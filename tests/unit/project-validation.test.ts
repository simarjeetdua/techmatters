import { describe, expect, it } from "vitest";
import { projectInputSchema, setupStepSchema } from "@/lib/validation/project";
import { projectIdeaInputSchema } from "@/lib/validation/project-idea";
import { seedIdeas } from "../../scripts/seed-ideas";
import { seedProjects } from "../../scripts/seed-projects";

const base = seedProjects[0]!;

describe("project validation", () => {
  it.each(seedProjects.map((p) => [p.slug, p] as const))("accepts seed project %s", (_, project) => {
    expect(projectInputSchema.safeParse(project).error).toBeUndefined();
  });

  it.each(seedIdeas.map((i) => [i.slug, i] as const))("accepts seed idea %s", (_, idea) => {
    expect(projectIdeaInputSchema.safeParse(idea).error).toBeUndefined();
  });

  it.each(["javascript:alert(1)", "http://example.com", "not a url"])("rejects live URL %s", (liveUrl) => {
    expect(projectInputSchema.safeParse({ ...base, liveUrl }).success).toBe(false);
  });

  it.each(["../secrets", "/etc", "C:\\x", "a/../../b"])("rejects setup folder %s", (cwd) => {
    expect(setupStepSchema.safeParse({ title: "x", cwd }).success).toBe(false);
  });

  it.each([999, 0, -5000, 1000.5])("rejects a price of %s", (priceInr) => {
    expect(projectInputSchema.safeParse({ ...base, priceInr }).success).toBe(false);
  });

  it("rejects chained commands", () => {
    expect(setupStepSchema.safeParse({ title: "x", commands: ["npm i && npm run dev"] }).success).toBe(false);
  });
});
