import { MongoMemoryServer } from "mongodb-memory-server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { listingSchema } from "@/lib/validation/admin";
import { connectToDatabase, disconnectFromDatabase } from "@/server/db/connection";
import { ContactMessage, Order } from "@/server/db/models";
import { createIndexes, seedDatabase } from "@/server/db/seed";
import { findListings, findMessages, findOwnerSummary, setMessageStatus, updateListing } from "@/server/services/admin";
import { findPublishedProjects } from "@/server/services/projects";
import { seedProjects } from "../../scripts/seed-projects";

let server: MongoMemoryServer;

beforeAll(async () => {
  server = await MongoMemoryServer.create({ instance: { launchTimeout: 50_000 } });
  process.env.MONGODB_URI = server.getUri("techmatters_admin");
  await connectToDatabase();
  await createIndexes();
  await seedDatabase(seedProjects, []);
});

afterAll(async () => {
  await disconnectFromDatabase();
  await server?.stop();
});

describe("admin", () => {
  it("counts only confirmed payments as received", async () => {
    const order = { clerkId: "user_a", slug: "worklance", title: "WorkLance", name: "A", email: "a@example.com" };
    await Order.create([
      { ...order, reference: "TM-AAAAAAAA", priceInr: 1000, status: "paid" },
      { ...order, reference: "TM-BBBBBBBB", priceInr: 5000, status: "completed" },
      { ...order, reference: "TM-CCCCCCCC", priceInr: 9000, status: "checking", utr: "123456789012" },
      { ...order, reference: "TM-DDDDDDDD", priceInr: 9000, status: "awaiting-payment" },
    ]);
    expect(await findOwnerSummary()).toMatchObject({
      toCheck: 1,
      awaitingPayment: 1,
      sold: 2,
      receivedInr: 6000,
      published: seedProjects.filter((project) => project.published).length,
      projects: seedProjects.length,
    });
  });

  it("lists new messages first and moves handled ones down", async () => {
    const message = { name: "A", email: "a@example.com", message: "A long enough message" };
    await ContactMessage.create({ ...message, subject: "First" });
    await ContactMessage.create({ ...message, subject: "Second" });
    const second = (await findMessages()).find(({ subject }) => subject === "Second")!;
    expect(await setMessageStatus(second.id, "replied")).toBe(true);
    expect((await findMessages()).map(({ subject, status }) => [subject, status])).toEqual([
      ["First", "new"],
      ["Second", "replied"],
    ]);
    expect(await setMessageStatus("0123456789abcdef01234567", "replied")).toBe(false);
  });

  it("changes the price and visibility that visitors see", async () => {
    expect(await updateListing("worklance", { priceInr: 2500, published: true, featured: false })).toBe(true);
    expect(await updateListing("prepflow", { priceInr: 5000, published: false, featured: true })).toBe(true);
    const published = await findPublishedProjects();
    expect(published.find(({ slug }) => slug === "worklance")?.priceInr).toBe(2500);
    expect(published.some(({ slug }) => slug === "prepflow")).toBe(false);
    expect((await findListings()).find(({ slug }) => slug === "prepflow")).toMatchObject({ published: false, featured: true });
    expect(await updateListing("missing", { priceInr: 1000, published: true, featured: false })).toBe(false);
  });

  it("rejects prices that are missing, too low or not whole numbers", () => {
    const flags = { published: true, featured: false };
    for (const priceInr of ["", "999", "-5000", "1000.5", "1e5", "abc"])
      expect(listingSchema.safeParse({ priceInr, ...flags }).success, priceInr).toBe(false);
    expect(listingSchema.parse({ priceInr: " 4500 ", ...flags }).priceInr).toBe(4500);
  });
});
