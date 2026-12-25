import { spawn } from "node:child_process";
import { MongoMemoryServer } from "mongodb-memory-server";
import { connectToDatabase, disconnectFromDatabase } from "@/server/db/connection";
import { createIndexes, seedDatabase } from "@/server/db/seed";
import { seedIdeas } from "./seed-ideas";
import { seedProjects } from "./seed-projects";

/** Builds and serves the site on a throwaway seeded database, so browser tests never touch a real one. */
const port = process.argv[2] ?? "3100";

function runNext(...args: string[]): Promise<number> {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", ...args], { stdio: "inherit" });
    child.on("exit", (code) => resolve(code ?? 1));
  });
}

async function main() {
  const database = await MongoMemoryServer.create({ instance: { launchTimeout: 50_000 } });
  // Real environment variables take precedence over .env.local.
  process.env.MONGODB_URI = database.getUri("techmatters_e2e");
  process.env.DESIGN_PREVIEW = "1";
  process.env.NEXT_DIST_DIR = ".next-test";
  // Tests submit forms and must never send a real email or show a real UPI ID.
  for (const name of ["RESEND_API_KEY", "GMAIL_USER", "GMAIL_APP_PASSWORD", "UPI_ID"]) process.env[name] = "";
  await connectToDatabase();
  await createIndexes();
  await seedDatabase(seedProjects, seedIdeas);
  await disconnectFromDatabase();

  const buildCode = await runNext("build");
  process.exitCode = buildCode || (await runNext("start", "--port", port));
  await database.stop();
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
