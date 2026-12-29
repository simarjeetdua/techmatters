import type { DIFFICULTIES, HTTP_METHODS, IDEA_CATEGORIES, PROJECT_CATEGORIES } from "@/lib/catalog";

/** What a project card needs; safe to send to the browser. */
export interface ProjectSummary {
  slug: string;
  title: string;
  shortDescription: string;
  category: (typeof PROJECT_CATEGORIES)[number];
  difficulty: (typeof DIFFICULTIES)[number];
  technologies: string[];
  /** In rupees. Missing when the project is not for sale. */
  priceInr?: number;
  /** The first few routes of an API, shown on its card in place of a screenshot. */
  apiPreview?: Pick<ApiEndpoint, "method" | "path">[];
  /** Missing when the project is for sale, or its source is not ready to share. */
  repositoryUrl?: string;
  liveUrl?: string;
  thumbnail?: { url: string; alt: string };
}

export interface ApiEndpoint {
  method: (typeof HTTP_METHODS)[number];
  path: string;
  text: string;
  signedIn: boolean;
}

export interface IdeaSummary {
  slug: string;
  title: string;
  description: string;
  category: (typeof IDEA_CATEGORIES)[number];
  difficulty: (typeof DIFFICULTIES)[number];
  technologies: string[];
  features: string[];
  learningOutcomes: string[];
}

export interface ProjectDetails extends ProjectSummary {
  fullDescription: string;
  /** The founder whose project it is. */
  founder?: string;
  objectives: string[];
  walkthrough: { title: string; text: string }[];
  apiEndpoints: ApiEndpoint[];
  features: string[];
  architecture: { layer: "Frontend" | "Backend" | "Database"; text: string }[];
  screenshots: { url: string; alt: string; width: number; height: number; device: "desktop" | "mobile" }[];
  prerequisites: string[];
  setupSteps: { title: string; cwd: string; commands: string[]; note?: string }[];
  environmentVariables: { name: string; description: string; required: boolean; example?: string; file: string }[];
}
