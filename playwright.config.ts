import { defineConfig, devices } from "@playwright/test";

const port = 3100;
// Windows always has Edge, so local runs need no browser download.
const channel = process.platform === "win32" ? "msedge" : undefined;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: 2, // Each worker is a whole browser; more than this runs short of memory on a 16 GB PC.
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}`, channel },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  // Builds the current code against a temporary seeded database, with component previews included.
  webServer: {
    command: `npx tsx --conditions=react-server scripts/test-server.ts ${port}`,
    url: `http://localhost:${port}`,
    // Set E2E_REUSE=1 to test a server already started with scripts/test-server.ts.
    reuseExistingServer: process.env.E2E_REUSE === "1",
    timeout: 300_000,
  },
});
