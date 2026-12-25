import "server-only";
import { projectInputSchema, type ProjectInput } from "@/lib/validation/project";
import { projectIdeaInputSchema, type ProjectIdeaInput } from "@/lib/validation/project-idea";
import { ContactMessage, Order, Project, ProjectIdea, ProjectStat, RateLimit, User } from "./models";

/** createIndexes only adds; unlike syncIndexes it never drops an index. */
export async function createIndexes(): Promise<void> {
  await Promise.all([Project, ProjectIdea, ContactMessage, Order, User, ProjectStat, RateLimit].map((m) => m.createIndexes()));
}

/** Inserts missing records only, so re-running never overwrites edits made in the admin dashboard. */
export async function seedDatabase(projects: ProjectInput[], ideas: ProjectIdeaInput[]) {
  // Validate everything before writing anything.
  const validProjects = projects.map((p) => projectInputSchema.parse(p));
  const validIdeas = ideas.map((i) => projectIdeaInputSchema.parse(i));
  const now = new Date();

  const projectResult = await Project.bulkWrite(
    validProjects.map((project) => ({
      updateOne: {
        filter: { slug: project.slug },
        update: { $setOnInsert: { ...project, ...(project.published && { publishedAt: now }) } },
        upsert: true,
      },
    })),
  );
  const ideaResult = await ProjectIdea.bulkWrite(
    validIdeas.map((idea) => ({
      updateOne: { filter: { slug: idea.slug }, update: { $setOnInsert: idea }, upsert: true },
    })),
  );

  return { projectsAdded: projectResult.upsertedCount, ideasAdded: ideaResult.upsertedCount };
}
