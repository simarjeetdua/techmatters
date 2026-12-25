import type { DIFFICULTIES, PROJECT_CATEGORIES } from "./catalog";

export const categoryLabels: Record<(typeof PROJECT_CATEGORIES)[number], string> = {
  "full-stack": "Full-stack",
  ai: "AI",
  saas: "SaaS",
  backend: "Backend",
  frontend: "Frontend",
  "cloud-devops": "Cloud and DevOps",
};

export const difficultyLabels: Record<(typeof DIFFICULTIES)[number], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const technologyNames: Record<string, string> = {
  aws: "AWS",
  "face-api": "face-api",
  "github-actions": "GitHub Actions",
  "github-api": "GitHub API",
  jwt: "JWT",
  langchain: "LangChain",
  llm: "LLM",
  "mistral-ai": "Mistral AI",
  mongodb: "MongoDB",
  nextjs: "Next.js",
  nodejs: "Node.js",
  postgresql: "PostgreSQL",
  "socket-io": "Socket.IO",
  "tailwind-css": "Tailwind CSS",
  typescript: "TypeScript",
  websockets: "WebSockets",
};

export function technologyLabel(slug: string): string {
  return technologyNames[slug] ?? slug.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}
