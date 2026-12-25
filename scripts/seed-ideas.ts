import type { ProjectIdeaInput } from "@/lib/validation/project-idea";

const ideas: Omit<ProjectIdeaInput, "order" | "published">[] = [
  {
    title: "Personal Reading Tracker", slug: "personal-reading-tracker", category: "beginner", difficulty: "beginner",
    description: "Log the books you read, rate them and see your progress towards a yearly goal.",
    technologies: ["react", "nodejs", "mongodb"],
    features: ["Add and edit books", "Reading status", "Yearly goal"],
    learningOutcomes: ["Build a complete CRUD flow", "Model simple data"],
  },
  {
    title: "Recipe Finder", slug: "recipe-finder", category: "beginner", difficulty: "beginner",
    description: "Search a public recipe API by ingredient and save favourites in the browser.",
    technologies: ["react", "tailwind-css"],
    features: ["Ingredient search", "Recipe details", "Saved favourites"],
    learningOutcomes: ["Call an external API", "Handle loading and error states"],
  },
  {
    title: "Event Booking App", slug: "event-booking-app", category: "intermediate", difficulty: "intermediate",
    description: "Let organisers publish events and attendees reserve a limited number of seats.",
    technologies: ["nextjs", "mongodb", "clerk"],
    features: ["Seat limits", "Booking confirmation", "Organiser dashboard"],
    learningOutcomes: ["Prevent double booking", "Apply role-based access"],
  },
  {
    title: "Team Kanban Board", slug: "team-kanban-board", category: "intermediate", difficulty: "intermediate",
    description: "Organise team tasks on shared boards with drag and drop.",
    technologies: ["react", "express", "mongodb"],
    features: ["Drag and drop", "Task assignment", "Board members"],
    learningOutcomes: ["Persist ordered lists", "Build optimistic interfaces"],
  },
  {
    title: "Multi-Vendor Marketplace", slug: "multi-vendor-marketplace", category: "advanced-full-stack", difficulty: "advanced",
    description: "A shop where many sellers manage products and orders are split between them.",
    technologies: ["nextjs", "postgresql", "stripe"],
    features: ["Seller storefronts", "Split orders", "Payment webhooks"],
    learningOutcomes: ["Design transactional data", "Process webhooks safely"],
  },
  {
    title: "Live Code Interview Room", slug: "live-code-interview-room", category: "advanced-full-stack", difficulty: "advanced",
    description: "Pair on code in a shared editor with a timer, notes and session replay.",
    technologies: ["react", "nodejs", "yjs", "websockets"],
    features: ["Shared editor", "Private notes", "Session replay"],
    learningOutcomes: ["Synchronise shared state", "Handle reconnection"],
  },
  {
    title: "Document Question Assistant", slug: "document-question-assistant", category: "ai-agentic", difficulty: "intermediate",
    description: "Upload documents and ask questions, with answers that cite the exact passage.",
    technologies: ["nextjs", "python", "vector-database"],
    features: ["Document upload", "Cited answers", "Conversation history"],
    learningOutcomes: ["Build a retrieval pipeline", "Measure answer quality"],
  },
  {
    title: "Issue Triage Agent", slug: "issue-triage-agent", category: "ai-agentic", difficulty: "advanced",
    description: "An agent that labels new repository issues, finds duplicates and drafts replies for approval.",
    technologies: ["typescript", "github-api", "llm"],
    features: ["Automatic labels", "Duplicate detection", "Human approval"],
    learningOutcomes: ["Design safe tool use", "Keep a person in control"],
  },
  {
    title: "Uptime Monitor", slug: "uptime-monitor", category: "saas", difficulty: "intermediate",
    description: "Check websites on a schedule, alert owners when they fail and publish status pages.",
    technologies: ["nextjs", "postgresql", "cron"],
    features: ["Scheduled checks", "Email alerts", "Public status page"],
    learningOutcomes: ["Run background jobs", "Store time-series data"],
  },
  {
    title: "Client Invoicing Platform", slug: "client-invoicing-platform", category: "saas", difficulty: "advanced",
    description: "Create invoices, collect payments and give every business its own workspace.",
    technologies: ["nextjs", "postgresql", "stripe"],
    features: ["Workspaces", "PDF invoices", "Payment tracking"],
    learningOutcomes: ["Isolate tenant data", "Handle money accurately"],
  },
  {
    title: "Automated Deployment Pipeline", slug: "automated-deployment-pipeline", category: "cloud-devops", difficulty: "intermediate",
    description: "Test, containerise and deploy an application on every merge, with one-step rollback.",
    technologies: ["docker", "github-actions", "aws"],
    features: ["Automated tests", "Image publishing", "Rollback"],
    learningOutcomes: ["Write a CI/CD workflow", "Manage deployment secrets"],
  },
  {
    title: "Infrastructure as Code Lab", slug: "infrastructure-as-code-lab", category: "cloud-devops", difficulty: "advanced",
    description: "Define a network, containers and monitoring in code, then rebuild it from nothing.",
    technologies: ["terraform", "aws", "prometheus"],
    features: ["Repeatable environments", "Load balancing", "Monitoring dashboards"],
    learningOutcomes: ["Manage infrastructure state", "Design for failure"],
  },
];

export const seedIdeas: ProjectIdeaInput[] = ideas.map((idea, order) => ({ ...idea, order, published: true }));
