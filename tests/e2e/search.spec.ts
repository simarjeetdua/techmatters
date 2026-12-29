import { expect, test } from "@playwright/test";

test("the sitemap lists only public pages, and robots.txt points to it", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url!).pathname);
  expect(paths.slice(0, 7)).toEqual(["/", "/projects", "/ideas", "/about", "/contact", "/privacy", "/terms"]);
  expect(paths).toContain("/projects/prepflow");
  for (const path of paths) expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(200);

  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toMatch(/Sitemap: https?:\/\/\S+\/sitemap\.xml/);
});

test("each public page names its own preferred address", async ({ page }) => {
  for (const path of ["/", "/projects", "/projects/prepflow", "/projects/student-auth-system", "/ideas", "/about", "/contact"]) {
    await page.goto(path);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical!).pathname).toBe(path);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  }
});

test("a project page tells search engines what is sold and for how much", async ({ page }) => {
  await page.goto("/projects/prepflow");
  await expect(page).toHaveTitle(/PrepFlow.*source code/);
  await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /₹5,000/);
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data).toMatchObject({ "@type": "Product", name: "PrepFlow", offers: { price: 5000, priceCurrency: "INR" } });
});

test("search engines are told about the startup, and about neither founder", async ({ page, request }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/^TechMatters: /);
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  const organization = data["@graph"].find((item: { "@type": string }) => item["@type"] === "Organization");
  expect(organization).toMatchObject({ name: "TechMatters" });

  for (const path of ["/", "/about", "/contact", "/projects/prepflow", "/projects/intervia", "/projects/student-auth-system"]) {
    const html = await (await request.get(path)).text();
    const forSearch = [
      ...html.matchAll(/<title>[^<]*<\/title>|<meta [^>]+>|<script type="application\/ld\+json">[^<]*<\/script>/g),
    ].join("\n");
    expect(forSearch, path).toContain("TechMatters");
    expect(forSearch, path).not.toMatch(/simarjeet|jayant/i);
  }
  expect((await request.get("/simarjeet-singh-dua.jpg")).status()).toBe(404);
});

test("the About page introduces both founders, with links to their work", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Why TechMatters exists");
  const founders = page.getByRole("region", { name: "Two developers, one startup" });
  for (const [name, portfolio] of [
    ["Simarjeet Singh Dua", "https://simarjeet-portfolio.vercel.app"],
    ["Jayant Dhakad", "https://jayantdhakad.netlify.app"],
  ] as const) {
    await expect(founders.getByRole("heading", { level: 3, name })).toBeAttached();
    await expect(founders.getByRole("link", { name: `Portfolio of ${name}` })).toHaveAttribute("href", portfolio);
  }
  await expect(page.locator("main img")).toHaveCount(0);
});

test("a project without a price links to its source and to the contact page, not to an order form", async ({ page }) => {
  await page.goto("/projects/intervia");
  await expect(page.getByText("A project by Jayant Dhakad")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ask about this project" })).toHaveAttribute("href", "/contact");
  await expect(page.getByRole("link", { name: /^Source code/ })).toHaveAttribute("href", "https://github.com/SvAlpha/Intervia-application");
  await expect(page.getByRole("link", { name: /^Buy/ })).toHaveCount(0);
});
