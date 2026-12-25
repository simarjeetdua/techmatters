import { defineConfig, devices } from "@playwright/test";

const port = 3100;
// Windows always has Edge, so local runs need no browser download.
const channel = process.platform === "win32" ? "msedge" : undefined;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  workers: 4,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}`, channel },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], channel } },
    { name: "mobile", use: { ...devices["Pixel 7"], channel } },
  ],
  // Builds first, so the tests always cover the current code, with component previews included.
  webServer: {
    command: `npm run build && npm run start -- --port ${port}`,
    url: `http://localhost:${port}`,
    env: { DESIGN_PREVIEW: "1" },
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
