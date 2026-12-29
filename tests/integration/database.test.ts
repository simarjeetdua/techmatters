import { MongoMemoryServer } from "mongodb-memory-server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { connectToDatabase, disconnectFromDatabase } from "@/server/db/connection";
import { ContactMessage, Project, ProjectIdea, RateLimit, User } from "@/server/db/models";
import { findProjectIdeas } from "@/server/services/ideas";
import { submitContactMessage } from "@/server/services/contact";
import { findFeaturedProjects, findProjectDetails, findPublishedProjects } from "@/server/services/projects";
import { createIndexes, seedDatabase } from "@/server/db/seed";
import { seedIdeas } from "../../scripts/seed-ideas";
import { seedProjects } from "../../scripts/seed-projects";
import { jayantProjects } from "../../scripts/seed-projects-jayant";

let server: MongoMemoryServer;

beforeAll(async () => {
  // Windows antivirus can delay the first launch of the binary well past the 10 s default.
  server = await MongoMemoryServer.create({ instance: { launchTimeout: 50_000 } });
  process.env.MONGODB_URI = server.getUri("techmatters_test");
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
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

  it("returns only published projects to the site, as plain data", async () => {
    const { projects, total } = await findFeaturedProjects(8);
    expect(total).toBe(12);
    expect(projects.map((p) => p.slug).sort()).toEqual(["bookflow-crm", "drug-inventory", "intervia", "pokedex", "prepflow", "student-auth-system", "worklance", "yoyo-ai-chatbot"]);
    expect(await findPublishedProjects()).toHaveLength(12);
    expect(await findProjectDetails("expensex")).toBeNull();
    expect(projects.map((p) => p.slug)).not.toContain("expensex");
    expect(structuredClone(projects)).toEqual(projects);
    expect(JSON.stringify(projects)).not.toMatch(/_id|published|verifiedAt/);
    const prepflow = projects.find((p) => p.slug === "prepflow");
    expect(prepflow?.thumbnail?.url).toBe("/screenshots/prepflow-desktop.webp");
    expect((await findProjectIdeas()).map((i) => i.slug)).toEqual(seedIdeas.map((i) => i.slug));
  });

  it("prices each project as agreed, and leaves Jayant's without one", async () => {
    const unpriced = jayantProjects.map((project) => project.slug);
    for (const { slug, priceInr } of await findPublishedProjects())
      expect(priceInr, slug).toBe(unpriced.includes(slug) ? undefined : ["prepflow", "yoyo-ai-chatbot"].includes(slug) ? 5000 : 1000);
  });

  it("never sends the repository of a project that is for sale, or whose source is not ready to share", async () => {
    for (const { slug, repo } of seedProjects.filter((p) => p.published && (p.priceInr || p.sourceAvailable === false))) {
      const details = await findProjectDetails(slug);
      expect(details?.repositoryUrl).toBeUndefined();
      expect(JSON.stringify(details)).not.toContain("github.com");
      expect(JSON.stringify(details)).not.toContain(`${repo.owner}/${repo.name}`);
    }
  });

  it("shows the source again when a project has no price", async () => {
    await Project.updateOne({ slug: "ai-emotion-detector" }, { $unset: { priceInr: 1 } });
    const details = await findProjectDetails("ai-emotion-detector");
    expect(details?.repositoryUrl).toBe("https://github.com/simarjeetdua/AI-Emotion-Detector-app");
    expect(details?.priceInr).toBeUndefined();
  });

  it("saves contact messages, records delivery and survives an email failure", async () => {
    const message = { name: "Test", email: "test@example.com", subject: "Delivered", message: "A message for the test." };
    expect(await submitContactMessage(message, "a", async () => true)).toBe("saved");
    expect(await submitContactMessage({ ...message, subject: "Undelivered" }, "a", async () => false)).toBe("saved");
    expect((await ContactMessage.findOne({ subject: "Delivered" }).lean())?.emailDelivered).toBe(true);
    expect((await ContactMessage.findOne({ subject: "Undelivered" }).lean())?.emailDelivered).toBe(false);
  });

  it("limits how many messages one visitor can send", async () => {
    const message = { name: "Test", email: "test@example.com", subject: "Limit", message: "A message for the test." };
    const results = await Promise.all(Array.from({ length: 8 }, () => submitContactMessage(message, "b", async () => true)));
    expect(results.filter((result) => result === "saved")).toHaveLength(5);
    expect(await submitContactMessage(message, "c", async () => true)).toBe("saved");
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
