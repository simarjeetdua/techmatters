import { connectToDatabase, disconnectFromDatabase } from "@/server/db/connection";
import { createIndexes, seedDatabase } from "@/server/db/seed";
import { seedIdeas } from "./seed-ideas";
import { seedProjects } from "./seed-projects";

async function main() {
  const { connection } = await connectToDatabase();
  // An Atlas URI without a database name silently writes to "test".
  if (connection.name === "test") {
    throw new Error('MONGODB_URI has no database name. Add one, for example ".../techmatters_dev".');
  }
  console.log(`Seeding database "${connection.name}"`);
  await createIndexes();
  const { projectsAdded, ideasAdded } = await seedDatabase(seedProjects, seedIdeas);
  console.log(`Added ${projectsAdded} projects and ${ideasAdded} ideas. Existing records were left unchanged.`);
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Seeding failed");
    process.exitCode = 1;
  })
  .finally(disconnectFromDatabase);
