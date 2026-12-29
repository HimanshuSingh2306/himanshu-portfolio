import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("response policies protect pages without denying local previews", async ({ request }) => {
  const dev = !!process.env.PLAYWRIGHT_PREVIEW;
  for (const path of ["/", "/projects/kairo-ai", "/social/home.png", "/resume/himanshu-singh.pdf", "/certificates/ibm-generative-ai-internship.pdf"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const headers = response.headers();
    expect(headers["x-powered-by"]).toBeUndefined();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    const policy = headers["content-security-policy"] ?? "";
    expect(policy).toContain("frame-src 'self'");
    expect(policy).toContain("script-src-attr 'none'");
    expect(policy.includes("unsafe-eval")).toBe(dev);
    expect(policy.includes("frame-ancestors 'self'")).toBe(!dev);
    if (!dev) expect(headers["x-frame-options"]).toBe("SAMEORIGIN");
  }
  expect((await request.get("/projects/missing-study")).status()).toBe(404);
});

test("skip link, storage denial and unavailable documents", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {get() { throw new Error("Storage unavailable"); }});
  });
  await page.route("**/achievements/*.webp", route => route.abort());
  await page.route("**/*.pdf*", route => route.abort());
  await page.goto("/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator(".milestones .view-document").press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("status")).toContainText("unavailable");
  await expect(dialog.getByRole("link")).toHaveAttribute("rel", "noopener noreferrer");
  await page.keyboard.press("Escape");
  await page.locator("#experience .view-document").nth(1).press("Enter");
  await expect(dialog.getByText("Open PDF", { exact: false })).toBeVisible();
  await expect(dialog.locator("a[download]")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.locator("#resume summary").press("Enter");
  await expect(page.locator("#resume a[download]")).toBeVisible();
});

test("short landscape menus and portrait touch controls", async ({ browser, baseURL }) => {
  const page = await browser.newPage({baseURL, isMobile:true, hasTouch:true, reducedMotion:"reduce", viewport:{width:740,height:320}});
  await page.goto("/", {waitUntil:"networkidle"});
  await page.locator(".menu").tap();
  const menu = page.locator("#links");
  expect(await menu.evaluate(el => el.getBoundingClientRect().bottom)).toBeLessThanOrEqual(320);
  await menu.locator('[href="#projects"]').tap();
  await expect(page).toHaveURL(/#projects$/);
  await page.setViewportSize({width:360,height:680});
  await page.locator(".milestones .view-document").tap();
  await page.getByRole("button",{name:"Enlarge"}).tap();
  await expect(page.locator(".document-stage")).toHaveAttribute("data-zoom","true");
  await page.setViewportSize({width:740,height:320});
  await page.getByRole("button",{name:"Close viewer"}).tap();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.close();
});
