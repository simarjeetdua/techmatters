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

test("the homepage and About page name the same founder to search engines", async ({ page, request }) => {
  type Item = { "@type": string; "@id": string; [key: string]: unknown };
  const items = async (path: string) => {
    await page.goto(path);
    const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
    return (type: string) => (data["@graph"] as Item[]).find((item) => item["@type"] === type)!;
  };

  const home = await items("/");
  await expect(page).toHaveTitle(/TechMatters by Simarjeet Singh Dua/);
  const person = home("Person");
  expect(home("WebSite")).toMatchObject({ name: "TechMatters", publisher: { "@id": home("Organization")["@id"] } });
  expect(home("Organization")).toMatchObject({ name: "TechMatters", founder: { "@id": person["@id"] } });
  expect(person).toMatchObject({ name: "Simarjeet Singh Dua" });

  const about = await items("/about");
  expect(about("ProfilePage")).toMatchObject({ mainEntity: { "@id": person["@id"] } });
  expect(about("Person")).toEqual(person);
  // What search engines are told about the founder is also written on the page. The portrait is for them only.
  await expect(page.getByText(person.description as string)).toBeVisible();
  await expect(page.locator('img[src*="simarjeet-singh-dua"]')).toHaveCount(0);
  const portrait = await request.get(new URL(person.image as string).pathname);
  expect(portrait.headers()["content-type"]).toBe("image/jpeg");
});
