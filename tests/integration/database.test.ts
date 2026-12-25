import { MongoMemoryServer } from "mongodb-memory-server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { connectToDatabase, disconnectFromDatabase } from "@/server/db/connection";
import { Project, ProjectIdea, RateLimit, User } from "@/server/db/models";
import { createIndexes, seedDatabase } from "@/server/db/seed";
import { seedIdeas } from "../../scripts/seed-ideas";
import { seedProjects } from "../../scripts/seed-projects";

let server: MongoMemoryServer;

beforeAll(async () => {
  // Windows antivirus can delay the first launch of the binary well past the 10 s default.
  server = await MongoMemoryServer.create({ instance: { launchTimeout: 50_000 } });
  process.env.MONGODB_URI = server.getUri("devlaunch_test");
  await connectToDatabase();
  await createIndexes();
});

afterAll(async () => {
  await disconnectFromDatabase();
  await server?.stop();
});

describe("database", () => {
  it("shares one connection between callers", () => {
    expect(connectToDatabase()).toBe(connectToDatabase());
  });

  it("seeds once and keeps later edits", async () => {
    expect(await seedDatabase(seedProjects, seedIdeas)).toEqual({
      projectsAdded: seedProjects.length,
      ideasAdded: seedIdeas.length,
    });
    await Project.updateOne({ slug: "prepflow" }, { title: "Edited" });

    expect(await seedDatabase(seedProjects, seedIdeas)).toEqual({ projectsAdded: 0, ideasAdded: 0 });
    expect((await Project.findOne({ slug: "prepflow" }).lean())?.title).toBe("Edited");
    expect(await ProjectIdea.countDocuments()).toBe(seedIdeas.length);
  });

  it("sets dates, and publishedAt only on published projects", async () => {
    const published = await Project.findOne({ published: true }).lean();
    const draft = await Project.findOne({ slug: "expensex" }).lean();
    expect(published?.publishedAt).toBeInstanceOf(Date);
    expect(published?.createdAt).toBeInstanceOf(Date);
    expect(draft?.published).toBe(false);
    expect(draft?.publishedAt).toBeUndefined();
  });

  it("enforces unique slugs and Clerk IDs in the database", async () => {
    const copy = await Project.findOne({ slug: "prepflow" }).lean();
    const { _id, ...duplicate } = copy!;
    expect(_id).toBeDefined();
    await expect(Project.create(duplicate)).rejects.toMatchObject({ code: 11000 });

    await User.create({ clerkId: "user_1" });
    await expect(User.create({ clerkId: "user_1" })).rejects.toMatchObject({ code: 11000 });
  });

  it("supports text search and expiring rate limits", async () => {
    const found = await Project.find({ $text: { $search: "webcam" } }).lean();
    expect(found.map((p) => p.slug)).toEqual(["ai-emotion-detector"]);
    const indexes = await RateLimit.collection.indexes();
    expect(indexes.some((index) => index.expireAfterSeconds === 0)).toBe(true);
  });

  it("writes nothing when any seed record is invalid", async () => {
    const before = await Project.countDocuments();
    const fresh = { ...seedProjects[0]!, slug: "brand-new" };
    await expect(seedDatabase([fresh, { ...fresh, slug: "Bad Slug" }], [])).rejects.toThrow();
    expect(await Project.countDocuments()).toBe(before);
  });
});
