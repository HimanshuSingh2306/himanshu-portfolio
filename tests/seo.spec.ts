import { expect, test } from "@playwright/test";
import { readdirSync } from "node:fs";

const routes = ["/", "/projects/student-performance-prediction-system", "/projects/kairo-ai", "/projects/anvaya-healthcare"];
const origin = process.env.TEST_CANONICAL_ORIGIN ?? "";
const crawl = process.env.TEST_INDEXABLE === "true";

test("server HTML exposes unique sharing metadata and accurate public entities", async ({ browser, baseURL, request }) => {
  test.setTimeout(90000);
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  const assets: string[] = [];
  page.on("request", req => assets.push(new URL(req.url()).pathname));
  const titles = new Set();
  const descriptions = new Set();
  for (const path of routes) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("img:not([alt])")).toHaveCount(0);
    const head = page.locator("head");
    const meta = (key: string) => head.locator('meta[name="' + key + '"], meta[property="' + key + '"]');
    const title = await page.title();
    const description = await meta("description").getAttribute("content");
    expect(description).toBeTruthy();
    titles.add(title);
    descriptions.add(description);
    const image = "/social/" + (path === "/" ? "home" : path.split("/").pop()) + ".png";
    for (const prefix of ["og", "twitter"]) {
      await expect(meta(prefix + ":title")).toHaveAttribute("content", title);
      await expect(meta(prefix + ":description")).toHaveAttribute("content", description!);
      await expect(meta(prefix + ":image")).toHaveAttribute("content", origin + image);
      await expect(meta(prefix + ":image:alt")).toHaveAttribute("content", /\S/);
    }
    await expect(meta("twitter:card")).toHaveAttribute("content", "summary_large_image");
    await expect(meta("og:image:width")).toHaveAttribute("content", "1200");
    await expect(meta("og:image:height")).toHaveAttribute("content", "630");
    const bytes = await (await request.get(image)).body();
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1200, 630]);
    await expect(meta("robots")).toHaveAttribute("content", crawl ? "index, follow" : "noindex, nofollow");
    const canonical = head.locator('link[rel="canonical"]');
    if (origin) {
      await expect(canonical).toHaveAttribute("href", origin + path);
      await expect(meta("og:url")).toHaveAttribute("content", origin + path);
    } else {
      await expect(canonical).toHaveCount(0);
      await expect(meta("og:url")).toHaveCount(0);
    }
    const raw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(raw).not.toMatch(/@gmail|telephone|address|birthDate|employer|localhost|chatgpt\.site/i);
    const graph = JSON.parse(raw!);
    expect(graph.isPartOf["@type"]).toBe("WebSite");
    expect(graph.url).toBe(origin ? origin + path : undefined);
    const entity = graph.mainEntity;
    expect(entity["@type"]).toBe(path === "/" ? "Person" : "CreativeWork");
    const person = path === "/" ? entity : path.includes("student-") ? entity.author : entity.contributor;
    expect(person.sameAs).toHaveLength(2);
    expect(person.name).toBe("Himanshu Singh");
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
  expect(assets.filter(path => path.startsWith("/social/"))).toEqual([]);
  await page.close();
});

test("robots and sitemap follow release settings", async ({ request }) => {
  const text = await (await request.get("/robots.txt")).text();
  expect(text).toContain(crawl ? "Allow: /" : "Disallow: /");
  expect(text.includes("Sitemap:")).toBe(crawl);
  const xml = await (await request.get("/sitemap.xml")).text();
  expect([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])).toEqual(origin ? routes.map(path => origin + path) : []);
});

test("approved documents remain accessible with standalone noindex", async ({ request }) => {
  for (const dir of ["resume", "certificates", "achievements"]) {
    for (const file of readdirSync("public/" + dir).filter(name => !name.startsWith("."))) {
      const res = await request.get("/" + dir + "/" + file);
      expect(res.status()).toBe(200);
      expect(res.headers()["x-robots-tag"]).toBe("noindex");
    }
  }
});
