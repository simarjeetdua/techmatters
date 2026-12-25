import type { ProjectInput } from "@/lib/validation/project";

/**
 * Written from each repository's README, manifests and source layout on 2026-12-25.
 * The setup steps have not been run end to end yet; that happens in Phase 6.
 */
const owner = "simarjeetdua";
const node = "Node.js 22 or newer";
const atlas = "A MongoDB database (a free Atlas cluster works)";

export const seedProjects: ProjectInput[] = [
  {
    title: "PrepFlow",
    slug: "prepflow",
    shortDescription: "An AI-powered assessment platform with timed mock tests, result analytics and a learning assistant.",
    fullDescription:
      "PrepFlow helps students practise mock tests, track their performance and review detailed results. Tests are timed and evaluated automatically, and an AI learning assistant answers questions along the way.",
    category: "ai",
    difficulty: "advanced",
    technologies: ["react", "vite", "nodejs", "express", "mongodb", "langchain", "mistral-ai"],
    features: [
      "Student authentication",
      "Timed mock tests",
      "Automated evaluation",
      "Result analytics and performance tracking",
      "AI learning assistant",
    ],
    frontendDetails: "A React single-page application built with Vite and React Router.",
    backendDetails: "An Express API with JWT authentication, request validation and file uploads through Cloudinary.",
    databaseDetails: "MongoDB accessed through Mongoose.",
    repo: { owner, name: "PrepFlow-AI-Powered-Student-Assessment-Mock-Test-Platform", branch: "main" },
    liveUrl: "https://prep-flow-ai-powered-student-assess.vercel.app",
    prerequisites: [node, atlas, "A Mistral AI API key for the assistant"],
    setupSteps: [
      {
        title: "Start the API",
        cwd: "backend",
        packageManager: "npm",
        commands: ["npm install", "npm run dev"],
        note: "Create backend/.env from backend/.env.example first. Runs on http://localhost:5000.",
      },
      {
        title: "Start the website",
        cwd: "frontend",
        packageManager: "npm",
        commands: ["npm install", "npm run dev"],
        note: "Use a second terminal. Create frontend/.env.local first so it calls your local API. Runs on http://localhost:5173.",
      },
    ],
    environmentVariables: [
      { name: "MONGO_URI", description: "MongoDB connection string", file: "backend/.env" },
      { name: "JWT_SECRET", description: "Long random string used to sign logins", file: "backend/.env" },
      { name: "JWT_EXPIRE", description: "How long a login lasts", example: "7d", file: "backend/.env" },
      { name: "MISTRAL_API_KEY", description: "Mistral AI key for the assistant", file: "backend/.env" },
      { name: "TAVILY_API_KEY", description: "Web search for the research agent", required: false, file: "backend/.env" },
      { name: "CLOUDINARY_CLOUD_NAME", description: "Cloudinary account for uploads", required: false, file: "backend/.env" },
      { name: "CLOUDINARY_API_KEY", description: "Cloudinary API key", required: false, file: "backend/.env" },
      { name: "CLOUDINARY_API_SECRET", description: "Cloudinary API secret", required: false, file: "backend/.env" },
      { name: "VITE_API_BASE_URL", description: "Address of your local API", example: "http://localhost:5000/api", file: "frontend/.env.local" },
    ],
    featured: true,
    published: true,
  },
  {
    title: "Real-Time User Editor",
    slug: "real-time-user-editor",
    shortDescription: "A collaborative code editor where several people type in the same document at once.",
    fullDescription:
      "A shared Monaco editor that keeps every participant's document in sync using Yjs over Socket.IO, and shows who is currently connected. The project also includes a Dockerfile that builds the frontend and backend into one image.",
    category: "full-stack",
    difficulty: "advanced",
    technologies: ["react", "vite", "tailwind-css", "nodejs", "express", "socket-io", "yjs", "docker"],
    features: ["Simultaneous multi-user editing", "Live list of connected users", "Monaco code editor", "Single-container build"],
    frontendDetails: "React and Tailwind CSS with the Monaco editor bound to a shared Yjs document.",
    backendDetails: "An Express server that synchronises documents through y-socket.io and serves the built frontend.",
    repo: { owner, name: "Real-Time-User-Editor", branch: "main" },
    prerequisites: ["Docker Desktop, running"],
    setupSteps: [
      {
        title: "Build and run the container",
        commands: ["docker build -t real-time-user-editor .", "docker run --rm -p 3000:3000 real-time-user-editor"],
        note: "Open http://localhost:3000 in two browser windows to see changes sync.",
      },
    ],
    featured: true,
    published: true,
  },
  {
    title: "AI Emotion Detector",
    slug: "ai-emotion-detector",
    shortDescription: "A web app that detects facial expressions from your webcam in real time.",
    fullDescription:
      "The Emotion Detector uses face-api in the browser to classify facial expressions from a live webcam feed. Visitors sign up, log in and see results on a dashboard as their expression changes.",
    category: "ai",
    difficulty: "intermediate",
    technologies: ["nextjs", "react", "mongodb", "face-api", "jwt"],
    features: ["Real-time expression detection", "Webcam dashboard", "Sign up and login"],
    frontendDetails: "Next.js using the Pages Router.",
    backendDetails: "Next.js API routes for sign up, login and the current user, with JWT sessions.",
    databaseDetails: "MongoDB accessed through Mongoose, storing user accounts.",
    repo: { owner, name: "AI-Emotion-Detector-app", branch: "main" },
    liveUrl: "https://ai-emotion-detector-app.vercel.app",
    prerequisites: [node, atlas, "A webcam"],
    setupSteps: [
      {
        title: "Install and start",
        packageManager: "npm",
        commands: ["npm install", "npm run dev"],
        note: "Create .env.local first. Runs on http://localhost:3000.",
      },
    ],
    environmentVariables: [
      { name: "MONGODB_URI", description: "MongoDB connection string", file: ".env.local" },
      { name: "JWT_SECRET", description: "Long random string used to sign logins", file: ".env.local" },
      { name: "JWT_EXPIRES_IN", description: "How long a login lasts", example: "7d", required: false, file: ".env.local" },
    ],
    featured: true,
    published: true,
  },
  {
    // Unpublished: earlier commits in the public repository contain real credentials.
    // Publish only after they have been rotated.
    title: "ExpenseX",
    slug: "expensex",
    shortDescription: "A finance manager for tracking accounts, transactions and budgets from one dashboard.",
    fullDescription:
      "ExpenseX is a full-stack finance management application for recording income and expenses across accounts, setting budgets and viewing spending on a dashboard.",
    category: "full-stack",
    difficulty: "advanced",
    technologies: ["nextjs", "react", "nodejs", "express", "mongodb", "clerk", "tailwind-css"],
    features: ["Multiple accounts", "Income and expense tracking", "Budgets", "Dashboard overview", "Clerk authentication"],
    frontendDetails: "Next.js App Router with shadcn/ui components.",
    backendDetails: "An Express API with separate account, transaction, budget and dashboard routes.",
    databaseDetails: "MongoDB accessed through Mongoose.",
    repo: { owner, name: "AI-FINANCE-MANAGEMENT", branch: "main" },
    prerequisites: [node, atlas, "A Clerk application"],
    setupSteps: [
      {
        title: "Start the API",
        cwd: "backend",
        packageManager: "npm",
        commands: ["npm install", "npm run dev"],
        note: "Create backend/.env from backend/.env.example first. Runs on http://localhost:5000.",
      },
      {
        title: "Start the website",
        cwd: "frontend",
        packageManager: "npm",
        commands: ["npm install", "npm run dev"],
        note: "Use a second terminal. Create frontend/.env.local first. Runs on http://localhost:3000.",
      },
    ],
    environmentVariables: [
      { name: "MONGO_URI", description: "MongoDB connection string", file: "backend/.env" },
      { name: "PORT", description: "Port for the API", example: "5000", file: "backend/.env" },
      { name: "FRONTEND_URL", description: "Address of the website", example: "http://localhost:3000", file: "backend/.env" },
      { name: "CLERK_PUBLISHABLE_KEY", description: "Clerk publishable key", file: "backend/.env" },
      { name: "CLERK_SECRET_KEY", description: "Clerk secret key", file: "backend/.env" },
      { name: "ARCJET_KEY", description: "Arcjet key", required: false, file: "backend/.env" },
      { name: "BACKEND_URL", description: "Address of your local API", example: "http://localhost:5000", file: "frontend/.env.local" },
      { name: "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", description: "Clerk publishable key", file: "frontend/.env.local" },
      { name: "CLERK_SECRET_KEY", description: "Clerk secret key", file: "frontend/.env.local" },
    ],
    featured: false,
    published: false,
  },
];
