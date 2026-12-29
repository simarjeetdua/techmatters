import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { founderByGitHub } from "@/lib/founders";
import { repositoryUrl } from "@/lib/repo-access/repository";
import { connectToDatabase } from "@/server/db/connection";
import { Project } from "@/server/db/models";
import type { ProjectRecord } from "@/server/db/models/project";
import type { ProjectDetails, ProjectSummary } from "@/types/project";

export const PROJECTS_TAG = "projects";

const summaryFields = "slug title shortDescription category difficulty technologies repo sourceAvailable liveUrl screenshots priceInr apiEndpoints";

function toSummary(project: ProjectRecord): ProjectSummary {
  const cover = [...project.screenshots]
    .sort((a, b) => a.order - b.order)
    .find((screenshot) => screenshot.device === "desktop");
  return {
    slug: project.slug,
    title: project.title,
    shortDescription: project.shortDescription,
    category: project.category,
    difficulty: project.difficulty,
    technologies: [...project.technologies],
    ...(project.priceInr && { priceInr: project.priceInr }),
    ...(!cover &&
      project.apiEndpoints?.length && {
        apiPreview: project.apiEndpoints.slice(0, 4).map(({ method, path }) => ({ method, path })),
      }),
    // Records saved before this field existed have no value, and their source is public.
    ...(project.sourceAvailable !== false && !project.priceInr && { repositoryUrl: repositoryUrl(project.repo) }),
    ...(project.liveUrl && { liveUrl: project.liveUrl }),
    ...(cover && { thumbnail: { url: cover.url, alt: cover.alt } }),
  };
}

export async function findFeaturedProjects(limit: number) {
  await connectToDatabase();
  const [projects, total] = await Promise.all([
    Project.find({ published: true, featured: true })
      .sort({ publishedAt: -1, title: 1 })
      .limit(limit)
      .select(summaryFields)
      .lean<ProjectRecord[]>(),
    Project.countDocuments({ published: true }),
  ]);
  return { projects: projects.map(toSummary), total };
}

export async function getFeaturedProjects(limit = 8) {
  "use cache";
  cacheLife("hours");
  cacheTag(PROJECTS_TAG);
  return findFeaturedProjects(limit);
}

export async function findPublishedProjects(): Promise<ProjectSummary[]> {
  await connectToDatabase();
  const projects = await Project.find({ published: true })
    .sort({ featured: -1, publishedAt: -1, title: 1 })
    .select(summaryFields)
    .lean<ProjectRecord[]>();
  return projects.map(toSummary);
}

export async function findProjectDetails(slug: string): Promise<ProjectDetails | null> {
  await connectToDatabase();
  const project = await Project.findOne({ slug, published: true }).lean<ProjectRecord>();
  if (!project) return null;
  const layers = [
    { layer: "Frontend" as const, text: project.frontendDetails },
    { layer: "Backend" as const, text: project.backendDetails },
    { layer: "Database" as const, text: project.databaseDetails },
  ];
  const founder = founderByGitHub(project.repo.owner)?.name;
  return {
    ...toSummary(project),
    ...(founder && { founder }),
    fullDescription: project.fullDescription,
    objectives: [...(project.objectives ?? [])],
    walkthrough: (project.walkthrough ?? []).map(({ title, text }) => ({ title, text })),
    apiEndpoints: (project.apiEndpoints ?? []).map(({ method, path, text, signedIn }) => ({ method, path, text, signedIn })),
    features: [...project.features],
    architecture: layers.flatMap(({ layer, text }) => (text ? [{ layer, text }] : [])),
    screenshots: [...project.screenshots]
      .sort((a, b) => a.order - b.order)
      .map(({ url, alt, width, height, device }) => ({ url, alt, width, height, device })),
    prerequisites: [...project.prerequisites],
    setupSteps: project.setupSteps.map(({ title, cwd, commands, note }) => ({
      title,
      cwd,
      commands: [...commands],
      ...(note && { note }),
    })),
    environmentVariables: project.environmentVariables.map(({ name, description, required, example, file }) => ({
      name,
      description,
      required,
      file,
      ...(example && { example }),
    })),
  };
}

/** Reads the price from the database at the time of the request, never from the visitor or a cache. */
export async function findProjectForSale(slug: string): Promise<{ title: string; priceInr: number } | null> {
  await connectToDatabase();
  const project = await Project.findOne({ slug, published: true }).select("title priceInr").lean<ProjectRecord>();
  return project?.priceInr ? { title: project.title, priceInr: project.priceInr } : null;
}

export async function getPublishedProjects() {
  "use cache";
  cacheLife("hours");
  cacheTag(PROJECTS_TAG);
  return findPublishedProjects();
}

export async function getProjectDetails(slug: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(PROJECTS_TAG);
  return findProjectDetails(slug);
}
