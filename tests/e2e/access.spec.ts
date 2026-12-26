import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("admin screens are accessible, and their forms refuse anyone who is not the owner", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/design/admin");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((violation) => violation.id)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);

  await page.getByLabel("Price in rupees").first().fill("1");
  await page.getByRole("button", { name: "Save PrepFlow" }).click();
  // The first action after a server start also loads the sign-in and database code.
  await expect(page.getByText(/^(Not allowed|That was not saved)/).first()).toBeVisible({ timeout: 15_000 });
  await page.getByRole("button", { name: "Mark as done: A project for a clinic" }).click();
  await expect(page.getByRole("alert").filter({ hasText: /Not allowed|not saved/ })).toBeVisible();

  await page.getByLabel("Email address of the new admin").fill("intruder@example.com");
  await page.getByRole("button", { name: "Approve admin" }).click();
  await expect(page.getByLabel("Email address of the new admin")).toHaveAccessibleDescription(/Not allowed|not saved/);
  await page.getByRole("button", { name: "Remove helper@example.com" }).click();
  await expect(page.getByRole("alert").filter({ hasText: /Not allowed|not saved/ })).toHaveCount(2);
});

for (const path of [
  "/projects/prepflow/buy",
  "/projects/prepflow/inside",
  "/orders",
  "/orders/TM-ABCDEFGH",
  "/admin",
  "/admin/orders",
  "/admin/messages",
  "/admin/projects",
  "/admin/team",
]) {
  test(`${path} sends signed-out visitors to sign in and gives nothing away`, async ({ page, request }) => {
    const direct = await request.get(path, { maxRedirects: 0 });
    expect(direct.status()).toBeGreaterThanOrEqual(300);
    expect(direct.status()).toBeLessThan(400);
    expect(await direct.text()).not.toContain("PrepFlow");

    await page.goto(path);
    await expect(page).toHaveURL(/\/sign-in/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sign in to TechMatters");
    // Clerk's own form, loaded with this project's keys.
    await expect(page.getByLabel(/email/i).first()).toBeVisible({ timeout: 15_000 });
  });
}

test("a forged session does not open the signed-in project pages", async ({ request }) => {
  for (const headers of [
    { cookie: "__session=forged.token.value; __client_uat=1" },
    { "x-clerk-auth-status": "signed-in", "x-clerk-auth-token": "forged" },
    { rsc: "1" },
    { "x-middleware-subrequest": "src/proxy:src/proxy:src/proxy:src/proxy:src/proxy" },
  ] as Record<string, string>[]) {
    for (const [path, secret] of [["inside", "How it works inside"], ["buy", "Continue to payment"]]) {
      const response = await request.get(`/projects/prepflow/${path}`, { maxRedirects: 0, headers });
      expect(await response.text()).not.toContain(secret);
    }
  }
});

test("a visitor sees a project and its price without an account, and signs in to buy", async ({ page, request }) => {
  const response = await request.get("/projects/prepflow", { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html).toContain("₹5,000");
  // The signed-in details, and the private repository's address, must not be in the public page's data either.
  for (const secret of ["github.com/simarjeetdua/PrepFlow", "npm install", "MONGODB_URI", "How it works inside"])
    expect(html).not.toContain(secret);
  expect((await request.get(`/projects/none-${Date.now()}`)).status()).toBe(404);

  await page.goto("/");
  await page.getByRole("link", { name: "View details of PrepFlow" }).click();
  await expect(page).toHaveURL(/\/projects\/prepflow$/);
  await expect(page.getByRole("heading", { level: 1, name: "PrepFlow" })).toBeVisible();
  await page.getByRole("link", { name: "Buy this project" }).click();
  await expect(page).toHaveURL(/\/sign-in\?.*prepflow.*buy/, { timeout: 15_000 });
});

test("contact form explains mistakes, keeps what was typed, then sends", async ({ page }) => {
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Test Visitor");
  await page.getByLabel("Email").fill("not-an-email");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Check the highlighted fields.")).toBeVisible();
  await expect(page.getByLabel("Email")).toHaveAccessibleDescription("Enter an email address like name@example.com");
  await expect(page.getByLabel("Name")).toHaveValue("Test Visitor");

  await page.getByLabel("Email").fill("visitor@example.com");
  await page.getByLabel("Subject").fill("A question");
  await page.getByLabel("Message", { exact: true }).fill("Can this project run on Windows?");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Message received")).toBeVisible();
});

test("order form refuses anyone who is not signed in", async ({ page }) => {
  await page.goto("/design/project/buy");
  await expect(page.getByText("₹5,000").first()).toBeVisible();
  const form = page.getByRole("region", { name: "Buy PrepFlow" });
  await form.getByLabel("Name").fill("Test Buyer");
  await form.getByLabel("Email").fill("buyer@example.com");
  await form.getByRole("button", { name: "Continue to payment" }).click();
  // The preview has no session, so the server must refuse and keep what was typed.
  await expect(form.getByRole("alert")).not.toBeEmpty();
  await expect(page).toHaveURL(/\/design\/project\/buy/);
  await expect(form.getByLabel("Name")).toHaveValue("Test Buyer");
});

test("payment page has a readable QR code and refuses reports without a session", async ({ page }) => {
  await page.goto("/design/order");
  await expect(page.getByRole("img", { name: "QR code to pay ₹5,000 to Example Name" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Copy the UPI ID" })).toBeVisible();
  await page.getByLabel("12-digit UPI reference").fill("123456789012");
  await page.getByRole("button", { name: "I have paid" }).click();
  // The preview has no session, so both forms must refuse, keep what was typed and change nothing.
  await expect(page.getByLabel("12-digit UPI reference")).toHaveAccessibleDescription(/signed out|not saved/);
  await expect(page.getByLabel("12-digit UPI reference")).toHaveValue("123456789012");

  await page.getByLabel(/How the buyer gets the code/).first().fill("https://example.com/code.zip");
  await page.getByRole("button", { name: "Money received, send the code" }).first().click();
  await expect(page.getByLabel(/How the buyer gets the code/).first()).toHaveAccessibleDescription(/not allowed|not saved/i);
});

test("order pages have no accessibility problems or sideways scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of ["/design/order", "/design/order/status", "/design/order/paid", "/design/order/closed"]) {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((violation) => violation.id)).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  }
});
