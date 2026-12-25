import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectToDatabase } from "@/server/db/connection";
import { ProjectIdea } from "@/server/db/models";
import type { ProjectIdeaRecord } from "@/server/db/models/project-idea";
import type { IdeaSummary } from "@/types/project";

export const IDEAS_TAG = "ideas";

export async function findProjectIdeas(): Promise<IdeaSummary[]> {
  await connectToDatabase();
  const ideas = await ProjectIdea.find({ published: true }).sort({ order: 1 }).lean<ProjectIdeaRecord[]>();
  return ideas.map((idea) => ({
    slug: idea.slug,
    title: idea.title,
    description: idea.description,
    category: idea.category,
    difficulty: idea.difficulty,
    technologies: [...idea.technologies],
    features: [...idea.features],
    learningOutcomes: [...idea.learningOutcomes],
  }));
}

export async function getProjectIdeas() {
  "use cache";
  cacheLife("hours");
  cacheTag(IDEAS_TAG);
  return findProjectIdeas();
}
