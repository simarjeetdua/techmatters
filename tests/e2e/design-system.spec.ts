import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = ["/", "/sign-in", "/ideas", "/about", "/contact", "/privacy", "/terms", "/design", "/projects", "/projects/prepflow", "/projects/student-auth-system", "/design/project/inside", "/design/project/buy"];

for (const path of pages) {
  test(`${path} loads cleanly, fits 360 px and passes the accessibility scan`, async ({ page, isMobile }) => {
    const errors: string[] = [];
    page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
    page.on("pageerror", (error) => errors.push(error.message));
    if (isMobile) await page.setViewportSize({ width: 360, height: 740 });
    // Skip entrance fades so colours are measured at full opacity.
    await page.emulateMedia({ reducedMotion: "reduce" });

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.headers()["x-powered-by"]).toBeUndefined();
    await expect(page).toHaveTitle(/TechMatters/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("every internal link resolves", async ({ page, request }) => {
  await page.goto("/");
  const links = await page.locator('a[href^="/"]').evaluateAll((all) => all.map((a) => a.getAttribute("href")!));
  expect(links.length).toBeGreaterThan(5);
  for (const href of new Set(links)) expect((await request.get(href)).status(), href).toBe(200);
});

test("header turns solid on scroll and marks the current page", async ({ page, isMobile }) => {
  await page.goto("/design");
  const header = page.getByRole("banner");
  await expect(header).toHaveAttribute("data-scrolled", "false");
  await page.evaluate(() => window.scrollTo(0, 400));
  await expect(header).toHaveAttribute("data-scrolled", "true");
  if (isMobile) return;
  await header.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL("/about");
  const current = header.getByRole("link", { name: "About" });
  await expect(current).toHaveAttribute("aria-current", "page");
  // Compared with the logo's accent stroke, so the test follows the design token.
  const accent = await header.locator("svg path").first().evaluate((path) => getComputedStyle(path).stroke);
  await expect(current.locator("span")).toHaveCSS("background-color", accent);
});

test("skip link is the first tab stop and moves focus to the content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("mobile menu works by keyboard, returns focus and closes on navigation", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  // Keys pressed in the moment before React attaches to the button do nothing, so wait for it.
  await expect
    .poll(() => trigger.evaluate((button) => Object.keys(button).some((key) => key.startsWith("__reactProps"))))
    .toBe(true);
  await trigger.focus();
  await page.keyboard.press("Enter");
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await menu.getByRole("link", { name: "Project Ideas" }).click();
  await expect(page).toHaveURL("/ideas");
  await expect(menu).toBeHidden();
});

test("dialog is accessible, traps focus and returns it on Escape", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/design");
  const trigger = page.getByRole("button", { name: "Open dialog" });
  await trigger.click();
  const dialog = page.getByRole("dialog", { name: "Before you continue" });
  await expect(dialog).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).include('[role="dialog"]').analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("Tab");
    expect(await dialog.evaluate((element) => element.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("cards below the fold reveal on scroll, but never hide with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto("/design");
  const last = page.locator("article").last().locator("..");
  await expect(last).toHaveAttribute("data-reveal", "hidden");
  await last.evaluate((element) => element.scrollIntoView({ block: "center" }));
  await expect(last).toHaveAttribute("data-reveal", "shown");
  await expect(last).toHaveCSS("opacity", "1");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/design");
  // The header reacts to scrolling only once the page's JavaScript is running.
  await page.evaluate(() => window.scrollTo(0, 20));
  await expect(page.getByRole("banner")).toHaveAttribute("data-scrolled", "true");
  await expect(page.locator('[data-reveal="hidden"]')).toHaveCount(0);
});

test("unknown addresses show the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page does not exist");
});

test("a crash shows the error page and can be retried", async ({ page }) => {
  await page.goto("/design/broken");
  await page.getByRole("button", { name: "Break this page" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page could not load");
  await expect(page.getByText("Deliberate test error")).toHaveCount(0);
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Error page test");
});
