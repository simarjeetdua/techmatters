import type { DIFFICULTIES, PROJECT_CATEGORIES } from "@/lib/catalog";

/** What a project card needs; safe to send to the browser. */
export interface ProjectSummary {
  slug: string;
  title: string;
  shortDescription: string;
  category: (typeof PROJECT_CATEGORIES)[number];
  difficulty: (typeof DIFFICULTIES)[number];
  technologies: string[];
  hasLiveDemo: boolean;
  thumbnail?: { url: string; alt: string };
}
