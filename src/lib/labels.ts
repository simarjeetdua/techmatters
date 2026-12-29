import type { DIFFICULTIES, IDEA_CATEGORIES, ORDER_EVENTS, ORDER_STATUSES, PROJECT_CATEGORIES } from "./catalog";

export const categoryLabels: Record<(typeof PROJECT_CATEGORIES)[number], string> = {
  "full-stack": "Full-stack",
  ai: "AI",
  saas: "SaaS",
  backend: "Backend",
  frontend: "Frontend",
  "cloud-devops": "Cloud and DevOps",
};

export const ideaCategoryLabels: Record<(typeof IDEA_CATEGORIES)[number], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  "advanced-full-stack": "Advanced full-stack",
  "ai-agentic": "AI and agents",
  saas: "SaaS",
  "cloud-devops": "Cloud and DevOps",
};

export const difficultyLabels: Record<(typeof DIFFICULTIES)[number], string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

const technologyNames: Record<string, string> = {
  aws: "AWS",
  bcrypt: "bcrypt",
  ejs: "EJS",
  "face-api": "face-api",
  "framer-motion": "Framer Motion",
  "github-actions": "GitHub Actions",
  "github-api": "GitHub API",
  "google-gemini": "Google Gemini",
  jwt: "JWT",
  langchain: "LangChain",
  llm: "LLM",
  "mistral-ai": "Mistral AI",
  mongodb: "MongoDB",
  nextjs: "Next.js",
  nodejs: "Node.js",
  npm: "npm",
  pokeapi: "PokeAPI",
  postgresql: "PostgreSQL",
  "socket-io": "Socket.IO",
  "tailwind-css": "Tailwind CSS",
  typescript: "TypeScript",
  websockets: "WebSockets",
};

export const orderStatusLabels: Record<(typeof ORDER_STATUSES)[number], string> = {
  "awaiting-payment": "Waiting for payment",
  checking: "Payment being checked",
  paid: "Code sent",
  completed: "Completed",
};

export const orderEventLabels: Record<(typeof ORDER_EVENTS)[number], string> = {
  placed: "Order placed",
  "payment-sent": "Payment reported",
  "payment-not-found": "Payment not found",
  "payment-confirmed": "Payment confirmed and code sent",
  completed: "Order completed",
};

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export function priceLabel(priceInr: number): string {
  return rupees.format(priceInr);
}

export function technologyLabel(slug: string): string {
  return technologyNames[slug] ?? slug.replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
}
