import { defineConfig, devices } from "@playwright/test";

const port = 3100;
// Windows always has Edge, so local runs need no browser download.
const channel = process.platform === "win32" ? "msedge" : undefined;

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}`, channel },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  // Tests the production build: run "npm run build" first.
  webServer: { command: `npm run start -- --port ${port}`, url: `http://localhost:${port}`, reuseExistingServer: false },
});
