import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { getPublishedProjects } from "@/server/services/projects";

// Only pages that open without signing in.
const publicPages = ["/", "/projects", "/ideas", "/about", "/contact", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getPublishedProjects();
  return [...publicPages, ...projects.map(({ slug }) => `/projects/${slug}`)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
