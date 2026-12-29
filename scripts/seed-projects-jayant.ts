import type { ProjectInput } from "@/lib/validation/project";

/**
 * Jayant Dhakad's projects, written from each repository's README and code on 2026-12-30.
 * None has a price yet, so none can be ordered. The setup steps have not been run end to end.
 */
const owner = "SvAlpha";
const node = "Node.js 22 or newer";
const atlas = "A MongoDB database (a free Atlas cluster works)";

export const jayantProjects: ProjectInput[] = [
  {
    title: "Intervia",
    slug: "intervia",
    walkthrough: [
      { title: "A candidate adds three things", text: "A PDF résumé, a short description of their experience, and the job posting they are aiming for." },
      { title: "The server reads the résumé", text: "Multer receives the file and pdf-parse takes out its text. Only signed-in users can reach this route." },
      { title: "Google Gemini prepares the report", text: "It is asked for structured data instead of free text. If the first model is busy or failing, a second one is tried once." },
      { title: "The report is saved", text: "It is stored in MongoDB under the candidate's account, so it can be opened again while they practise." },
    ],
    objectives: [
      "Asking an AI model for structured data you can store and display",
      "Falling back to a second model when the first is unavailable",
      "Reading text from an uploaded PDF",
      "Keeping people signed in with a JWT cookie",
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/auth/register", text: "Create an account" },
      { method: "POST", path: "/api/auth/login", text: "Sign in" },
      { method: "GET", path: "/api/auth/logout", text: "Sign out" },
      { method: "GET", path: "/api/auth/getme", text: "Read the current user", signedIn: true },
      { method: "POST", path: "/api/interview", text: "Create a report from a résumé and a job", signedIn: true },
      { method: "GET", path: "/api/interview", text: "List your reports", signedIn: true },
      { method: "GET", path: "/api/interview/:reportId", text: "Open one report", signedIn: true },
    ],
    shortDescription: "Turns a résumé and a job posting into interview questions, skill gaps and a 7-day practice plan.",
    fullDescription:
      "Intervia compares a PDF résumé and a short self-description with a job posting, then uses Google Gemini to write a preparation report. The report gives a match score, 10 technical and 5 behavioural questions with suggested answers, skill gaps in order of priority, and a plan for the week. The score is an AI estimate, not a prediction of who gets hired.",
    category: "ai",
    difficulty: "intermediate",
    technologies: ["react", "vite", "sass", "nodejs", "express", "mongodb", "google-gemini", "jwt", "bcrypt"],
    features: [
      "Match score between a résumé and a job",
      "10 technical questions with suggested answers",
      "5 behavioural questions with suggested answers",
      "Skill gaps marked low, medium or high priority",
      "A 7-day preparation plan",
      "Saved reports to open again",
    ],
    frontendDetails: "A React single-page application built with Vite, React Router, Axios and Sass, organised by feature.",
    backendDetails: "An Express API with JWT cookies and bcrypt. Multer and pdf-parse read the résumé, and Google Gemini returns the report as structured JSON.",
    databaseDetails: "MongoDB through Mongoose, with models for users, interview reports and signed-out tokens.",
    repo: { owner, name: "Intervia-application", branch: "main" },
    prerequisites: [node, atlas, "A Google Gemini API key"],
    setupSteps: [
      { title: "Install the shared packages", packageManager: "npm", commands: ["npm ci"] },
      {
        title: "Start the API",
        cwd: "backend",
        packageManager: "npm",
        commands: ["npm ci", "npm run dev"],
        note: "Create backend/.env first. Runs on http://localhost:3000.",
      },
      {
        title: "Start the website",
        cwd: "frontend",
        packageManager: "npm",
        commands: ["npm ci", "npm run dev"],
        note: "Use a second terminal. It must run on http://localhost:5173, the only address the API accepts.",
      },
    ],
    environmentVariables: [
      { name: "MONGO_URI", description: "MongoDB connection string", file: "backend/.env" },
      { name: "JWT_SECRET_KEY", description: "Long random string used to sign logins", file: "backend/.env" },
      { name: "GEMINI_API_KEY", description: "Google Gemini API key", file: "backend/.env" },
    ],
    featured: true,
    published: true,
  },
  {
    title: "Drug Inventory",
    slug: "drug-inventory",
    walkthrough: [
      { title: "A hospital records what it used", text: "Staff log the drug and the quantity, and the stock level goes down at once." },
      { title: "The server checks the limit", text: "When stock reaches a drug's critical level, headquarters is alerted and a purchase order for three times that level is created." },
      { title: "Headquarters assigns a vendor", text: "The order is confirmed and its shipment history begins." },
      { title: "The vendor reports each stage", text: "Only the assigned vendor can update the order. Every change adds a new line to its history." },
      { title: "Delivery restocks the drug", text: "The delivered quantity is added back to the stock, and the audit log records it." },
    ],
    objectives: [
      "Reordering stock automatically when it runs low",
      "Giving three roles their own dashboards and permissions",
      "Keeping an audit log of every important action",
      "Documenting an API with Swagger",
    ],
    apiEndpoints: [
      { method: "POST", path: "/api/auth/register", text: "Create an account for a role" },
      { method: "POST", path: "/api/auth/login", text: "Sign in" },
      { method: "GET", path: "/api/stock", text: "List every drug in stock", signedIn: true },
      { method: "POST", path: "/api/consume", text: "Record what a hospital used", signedIn: true },
      { method: "GET", path: "/api/orders", text: "List purchase orders", signedIn: true },
      { method: "PUT", path: "/api/orders/:id/assign", text: "Assign a vendor", signedIn: true },
      { method: "PUT", path: "/api/orders/:id/status", text: "Report a delivery stage", signedIn: true },
      { method: "GET", path: "/api/shipment/:orderId", text: "Read a shipment's history", signedIn: true },
      { method: "GET", path: "/api/audit", text: "Read the audit log", signedIn: true },
    ],
    shortDescription: "Tracks medicine stock across a headquarters, hospitals and vendors, and reorders before it runs out.",
    fullDescription:
      "An inventory and supply chain system with separate dashboards for headquarters, hospital staff and vendors. Hospitals record what they use, low stock creates a purchase order by itself, and vendors report each delivery stage until the stock is filled again. It is a team project: Jayant Dhakad led the team and was responsible for the backend.",
    category: "full-stack",
    difficulty: "advanced",
    technologies: ["react", "vite", "tailwind-css", "nodejs", "express", "mongodb", "jwt", "swagger", "helmet"],
    features: [
      "Dashboards for headquarters, hospitals and vendors",
      "Purchase orders created when stock runs low",
      "Shipment history for every order",
      "Alerts for critical stock levels",
      "Audit log of stock and order changes",
      "Interactive API documentation",
    ],
    frontendDetails: "A React single-page application built with Vite, React Router and Tailwind CSS, with a protected page for each role.",
    backendDetails: "An Express API with JWT authentication, role checks, input validation and request limits, documented with Swagger.",
    databaseDetails: "MongoDB through Mongoose, with nine models covering stock, orders, shipments, consumption, notifications and audit records.",
    repo: { owner, name: "Drug-Inventory-Tracking-System", branch: "main" },
    // Turn on once the database login in the public server/.env.example is removed and replaced.
    sourceAvailable: false,
    prerequisites: [node, atlas],
    setupSteps: [
      {
        title: "Start the API",
        cwd: "server",
        packageManager: "npm",
        commands: ["npm install", "npm run seed", "npm run dev"],
        note: "Create server/.env first. The seed command deletes what is in the database and adds sample data, so use an empty one. Runs on http://localhost:5000.",
      },
      {
        title: "Start the website",
        cwd: "client",
        packageManager: "npm",
        commands: ["npm install", "npm run dev"],
        note: "Use a second terminal. Runs on http://localhost:5173.",
      },
    ],
    environmentVariables: [
      { name: "MONGO_URI", description: "Connection string of your own, empty MongoDB database", file: "server/.env" },
      { name: "JWT_SECRET", description: "Long random string used to sign logins", file: "server/.env" },
      { name: "JWT_EXPIRES_IN", description: "How long a login lasts", example: "7d", file: "server/.env" },
      { name: "PORT", description: "Port for the API", example: "5000", required: false, file: "server/.env" },
      { name: "CORS_ORIGIN", description: "Address of the website", example: "http://localhost:5173", file: "server/.env" },
    ],
    featured: false,
    published: true,
  },
  {
    title: "Pokédex",
    slug: "pokedex",
    walkthrough: [
      { title: "A visitor searches for a name", text: "The form sends it to the server as part of the address." },
      { title: "The server asks PokeAPI", text: "It keeps only what the page needs: the image, cry, types, abilities and stats." },
      { title: "One template draws both screens", text: "The closed Pokédex is the search page. With a result, the same template opens it." },
    ],
    objectives: [
      "Rendering pages on the server with Express and EJS",
      "Turning a deeply nested API reply into simple data",
      "Handling a name that does not exist",
    ],
    shortDescription: "A Pokédex that looks like the real device, with live stats, types and sounds for any Pokémon.",
    fullDescription:
      "Search for a Pokémon by name and the Pokédex opens to show its picture, types, abilities and animated stat bars, and plays its cry. The data comes live from PokeAPI, and every page is rendered on the server.",
    category: "full-stack",
    difficulty: "beginner",
    technologies: ["nodejs", "express", "ejs", "pokeapi"],
    features: ["Search any Pokémon by name", "Colours for each type", "Animated stat bars", "The Pokémon's own cry", "Closed and open Pokédex screens"],
    frontendDetails: "One EJS template with plain CSS and no framework.",
    backendDetails: "An Express server that fetches each Pokémon from PokeAPI with Axios and prepares it for the page.",
    repo: { owner, name: "PokeDex", branch: "main" },
    liveUrl: "https://pokedex-9k98.onrender.com",
    screenshots: [
      { url: "/screenshots/pokedex-desktop.webp", alt: "Pokédex on a desktop, open at Charizard with its types and stats", width: 1440, height: 900, device: "desktop", order: 0 },
      { url: "/screenshots/pokedex-mobile.webp", alt: "Pokédex on a phone, open at Charizard", width: 780, height: 1688, device: "mobile", order: 1 },
    ],
    prerequisites: [node],
    setupSteps: [
      {
        title: "Install and start",
        packageManager: "npm",
        commands: ["npm install", "node index.js"],
        note: "Runs on http://localhost:3000 and needs an internet connection.",
      },
    ],
    featured: false,
    published: true,
  },
  {
    title: "Task Manager",
    slug: "task-manager",
    walkthrough: [
      { title: "A task is added", text: "The server ignores empty tasks and ones already on the list." },
      { title: "The page shows two lists", text: "Separate SQL queries read the tasks still to do and the finished ones." },
      { title: "Tasks are finished or deleted", text: "Each button sends the task's id, and the page loads again with the new lists." },
    ],
    objectives: [
      "Reading and writing PostgreSQL from Express",
      "Using query parameters to keep SQL safe",
      "Building a full app with server-rendered pages",
    ],
    apiEndpoints: [
      { method: "GET", path: "/", text: "Show open and finished tasks" },
      { method: "POST", path: "/add", text: "Add a task" },
      { method: "POST", path: "/done", text: "Mark a task as finished" },
      { method: "POST", path: "/delete", text: "Delete a task" },
    ],
    shortDescription: "A to-do app styled like paper notes, with its tasks stored in PostgreSQL.",
    fullDescription:
      "A small full-stack to-do app with a handwritten, paper look. Tasks are added, finished and deleted through an Express server and kept in a PostgreSQL database, so they are still there after a restart.",
    category: "full-stack",
    difficulty: "beginner",
    technologies: ["nodejs", "express", "ejs", "postgresql"],
    features: ["Add, finish and delete tasks", "Separate lists for open and finished tasks", "No duplicate tasks", "A paper-note design"],
    frontendDetails: "An EJS template with custom CSS.",
    backendDetails: "An Express server that runs parameterised SQL through the pg package.",
    databaseDetails: "PostgreSQL with one table for the tasks.",
    repo: { owner, name: "To-Do-ist-with-backend-", branch: "main" },
    // Turn on once the database password is moved out of the public index.js.
    sourceAvailable: false,
    prerequisites: [node, "PostgreSQL, running on your computer"],
    setupSteps: [
      {
        title: "Create the database",
        commands: [
          'psql -U postgres -c "CREATE DATABASE todolist"',
          'psql -U postgres -d todolist -c "CREATE TABLE list (id SERIAL PRIMARY KEY, task TEXT NOT NULL, completed BOOLEAN NOT NULL DEFAULT false)"',
        ],
      },
      {
        title: "Install and start",
        packageManager: "npm",
        commands: ["npm install", "node index.js"],
        note: "First put your own PostgreSQL password in index.js. Runs on http://localhost:3000.",
      },
    ],
    featured: false,
    published: true,
  },
  {
    title: "Suggest CLI",
    slug: "suggest-cli",
    walkthrough: [
      { title: "You type what you remember", text: "The search words are passed to the command." },
      { title: "It asks the npm registry", text: "The public search returns up to eight matching packages, best match first." },
      { title: "The results are printed", text: "Each one shows its name, version and description in colour." },
    ],
    objectives: ["Building a command-line tool with Node.js", "Calling a public API without extra packages", "Showing clear messages for no results or no connection"],
    shortDescription: "A command-line tool that finds npm packages without leaving the terminal.",
    fullDescription:
      "Suggest CLI searches the npm registry from the terminal. Type part of a package name and it lists up to eight matches with their versions and descriptions, so you do not have to open a browser to remember a name.",
    category: "backend",
    difficulty: "beginner",
    technologies: ["nodejs", "npm"],
    features: ["Search npm from the terminal", "Up to eight ranked matches", "Version and description of each package", "Clear message when nothing is found"],
    backendDetails: "A single Node.js file that calls the npm registry's search with the built-in fetch, and uses chalk for colour.",
    repo: { owner, name: "Npm_suggest", branch: "main" },
    prerequisites: [node],
    setupSteps: [
      {
        title: "Install and search",
        packageManager: "npm",
        commands: ["npm install", "node index.js react"],
        note: "Replace react with the package you are looking for.",
      },
    ],
    featured: false,
    published: true,
  },
];
