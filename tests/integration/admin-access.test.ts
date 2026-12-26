import { MongoMemoryServer } from "mongodb-memory-server";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { approve, remove } from "@/app/admin/team/actions";
import { isAdmin, isOwner } from "@/server/auth";
import { connectToDatabase, disconnectFromDatabase } from "@/server/db/connection";
import { Admin } from "@/server/db/models";
import { findApprovedAdmins } from "@/server/services/admin-access";

type Email = { emailAddress: string; verification: { status: string } | null };
const session = vi.hoisted(() => ({ emails: undefined as Email[] | undefined }));

vi.mock("@clerk/nextjs/server", () => ({
  auth: async () => ({ isAuthenticated: Boolean(session.emails) }),
  currentUser: async () => (session.emails ? { emailAddresses: session.emails } : null),
}));
vi.mock("next/cache", () => ({ io: async () => {}, refresh: () => {} }));

const signIn = (emailAddress: string, status = "verified") => {
  session.emails = [{ emailAddress, verification: { status } }];
};
const form = (email: string) => {
  const data = new FormData();
  data.set("email", email);
  return data;
};

let server: MongoMemoryServer;

beforeAll(async () => {
  server = await MongoMemoryServer.create({ instance: { launchTimeout: 50_000 } });
  process.env.MONGODB_URI = server.getUri("techmatters_access");
  process.env.CONTACT_TO_EMAIL = "Owner@example.com";
  await connectToDatabase();
});

beforeEach(async () => {
  session.emails = undefined;
  await Admin.deleteMany();
});

afterAll(async () => {
  await disconnectFromDatabase();
  await server?.stop();
});

describe("who is an admin", () => {
  it("is the owner alone until the owner approves someone", async () => {
    expect([await isOwner(), await isAdmin()]).toEqual([false, false]);
    signIn("visitor@example.com");
    expect([await isOwner(), await isAdmin()]).toEqual([false, false]);
    signIn("owner@example.com");
    expect([await isOwner(), await isAdmin()]).toEqual([true, true]);
  });

  it("does not trust an address that is not verified", async () => {
    signIn("owner@example.com", "unverified");
    expect([await isOwner(), await isAdmin()]).toEqual([false, false]);
    signIn("owner@example.com");
    await approve({}, form("helper@example.com"));
    signIn("helper@example.com", "unverified");
    expect(await isAdmin()).toBe(false);
  });

  it("lets the owner approve and remove an admin", async () => {
    signIn("owner@example.com");
    expect(await approve({}, form(" Helper@Example.com "))).toEqual({ approved: "helper@example.com" });
    await approve({}, form("helper@example.com"));
    expect((await findApprovedAdmins()).map(({ email }) => email)).toEqual(["helper@example.com"]);
    signIn("Helper@example.com");
    expect([await isOwner(), await isAdmin()]).toEqual([false, true]);
    signIn("owner@example.com");
    expect(await remove("helper@example.com", {}, new FormData())).toEqual({});
    signIn("helper@example.com");
    expect(await isAdmin()).toBe(false);
  });

  it("refuses visitors and approved admins who try to approve or remove someone", async () => {
    signIn("owner@example.com");
    await approve({}, form("helper@example.com"));
    for (const email of ["helper@example.com", "visitor@example.com"]) {
      signIn(email);
      expect((await approve({}, form("friend@example.com"))).error).toBe("Not allowed.");
      expect((await remove("helper@example.com", {}, new FormData())).error).toBe("Not allowed.");
    }
    session.emails = undefined;
    expect((await approve({}, form("friend@example.com"))).error).toBe("Not allowed.");
    expect((await findApprovedAdmins()).map(({ email }) => email)).toEqual(["helper@example.com"]);
  });

  it("explains a mistyped address and saves nothing", async () => {
    signIn("owner@example.com");
    expect(await approve({}, form("not-an-email"))).toMatchObject({ error: expect.stringContaining("name@example.com") });
    expect((await approve({}, form("OWNER@example.com"))).error).toBe("You are already the owner.");
    expect(await findApprovedAdmins()).toEqual([]);
  });
});
