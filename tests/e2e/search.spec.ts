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

test("the homepage describes the site to search engines", async ({ page }) => {
  await page.goto("/");
  const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(data).toMatchObject({ "@type": "WebSite", name: "TechMatters" });
});
