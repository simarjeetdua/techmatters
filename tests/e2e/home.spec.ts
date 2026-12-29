import { expect, test } from "@playwright/test";

const demo = (page: import("@playwright/test").Page) => page.getByRole("region", { name: "How a project launch looks" });

test("shows every section, with published projects from the database only", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Book Your Next Full-Stack Project");
  for (const name of [
    "Explore. Suggest. Buy.",
    "Featured projects",
    "What we can build for you",
    "From finding a project to running it",
    "Why TechMatters?",
    "Not sure what to build?",
    "Questions before you buy",
    "Let's talk about your project",
  ])
    await expect(page.getByRole("heading", { level: 2, name })).toBeAttached();

  const featured = page.getByRole("region", { name: "Featured projects" });
  await expect(featured.getByRole("article")).toHaveCount(6);
  await expect(page.getByText("12 projects to explore")).toBeVisible();
  await expect(page.getByText("ExpenseX")).toHaveCount(0);
});

test("hero content is in the server HTML, not added by JavaScript", async ({ request }) => {
  const html = (await (await request.get("/")).text()).replace(/<[^>]+>/g, "");
  expect(html).toContain("Book Your Next Full-Stack Project");
  expect(html).toContain("PrepFlow");
});

test("demo advances by itself, and pauses, plays and switches on request", async ({ page }) => {
  await page.goto("/");
  const step = (name: string) => demo(page).getByRole("button", { name, exact: true });
  await expect(step("Discover")).toHaveAttribute("aria-current", "step");
  await expect(step("Preview")).toHaveAttribute("aria-current", "step", { timeout: 8000 });

  await step("Launch").click();
  await expect(step("Launch")).toHaveAttribute("aria-current", "step");
  await expect(demo(page).getByText("Once it is yours, open it in VS Code and follow the steps.")).toBeVisible();
  await page.mouse.move(0, 0);
  await page.waitForTimeout(5600);
  await expect(step("Launch")).toHaveAttribute("aria-current", "step");

  await demo(page).getByRole("button", { name: "Play the demo" }).click();
  await page.mouse.move(0, 0);
  await expect(step("Discover")).toHaveAttribute("aria-current", "step", { timeout: 8000 });
});

test("demo stays still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await demo(page).scrollIntoViewIfNeeded();
  await page.waitForTimeout(5600);
  await expect(demo(page).getByRole("button", { name: "Discover", exact: true })).toHaveAttribute("aria-current", "step");
  await expect(demo(page).getByRole("button", { name: "Pause the demo" })).toBeHidden();
});

test("floating labels never cover the demo", async ({ page, isMobile }) => {
  test.skip(isMobile, "Labels are hidden on small screens");
  await page.goto("/");
  const box = (await demo(page).boundingBox())!;
  const labels = await page.locator(".animate-float").all();
  expect(labels.length).toBeGreaterThan(0);
  for (const label of labels) {
    const { y, height } = (await label.boundingBox())!;
    expect(y + height <= box.y || y >= box.y + box.height).toBe(true);
  }
});

test("demo does not shift the layout between steps", async ({ page }) => {
  await page.goto("/");
  const height = async () => (await demo(page).boundingBox())?.height;
  const before = await height();
  for (const name of ["Preview", "Launch"]) {
    await demo(page).getByRole("button", { name, exact: true }).click();
    expect(await height()).toBeCloseTo(before!, 1);
  }
});

test("idea categories switch by mouse and arrow keys", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "SaaS" }).click();
  await expect(page.getByRole("heading", { name: "Uptime Monitor" })).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Cloud and DevOps" })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("heading", { name: "Automated Deployment Pipeline" })).toBeVisible();
});

test("the moving project screens can be paused", async ({ page }) => {
  await page.goto("/");
  const state = () => page.locator(".wall-column").first().evaluate((column) => getComputedStyle(column).animationPlayState);
  expect(await state()).toBe("running");
  await page.getByRole("button", { name: "Pause the moving screens" }).click();
  await expect(page.getByRole("button", { name: "Play the moving screens" })).toBeVisible();
  expect(await state()).toBe("paused");
});

test("the Services link opens the services from any page", async ({ page, isMobile }) => {
  await page.goto("/about");
  if (isMobile) await page.getByRole("button", { name: /menu/i }).click();
  await page.getByRole("navigation", { name: isMobile ? "Mobile" : "Main" }).getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/\/#services$/);
  const services = page.getByRole("region", { name: "What we can build for you" });
  await expect(services.getByRole("heading", { level: 2 })).toBeInViewport();
  await expect(services.getByRole("heading", { level: 3 })).toHaveCount(6);
  await expect(services.getByRole("heading", { name: "LLM and AI integration" })).toBeAttached();
});

test("ideas page lists every idea", async ({ page }) => {
  await page.goto("/ideas");
  await expect(page.getByRole("article")).toHaveCount(12);
});
