import { expect, test } from "@playwright/test";

const preview = !!process.env.PLAYWRIGHT_PREVIEW;
test.use({ reducedMotion: "reduce" });

for (const theme of ["dark", "light"]) {
  test(theme + " layout, anchors and section bounds", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await page.goto("/", { waitUntil: "networkidle" });
    if (theme === "light")
      await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 840 });
      const checks = await page.evaluate(() => ({
        fits: document.documentElement.scrollWidth <= innerWidth,
        nav:
          document.querySelector("nav")!.scrollWidth <=
          document.querySelector("nav")!.clientWidth,
        sections: Array.from(document.querySelectorAll("section")).every(
          (s) => s.scrollHeight <= s.clientHeight + 1,
        ),
        images: Array.from(document.images).every(
          (i) => i.complete && i.naturalWidth > 0,
        ),
        anchors: Array.from(
          document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
        ).every((a) => !!document.getElementById(a.hash.slice(1))),
      }));
      expect(checks, String(width)).toEqual({
        fits: true,
        nav: true,
        sections: true,
        images: true,
        anchors: true,
      });
    }
    await page.getByRole("link", { name: "Explore My Work" }).click();
    await expect(page.locator("nav a[aria-current]")).toHaveText("Projects");
    expect(errors).toEqual([]);
  });
}

test("mobile menu supports escape, focus return and selection", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/", { waitUntil: "networkidle" });
  const menu = page.getByRole("button", { name: "Open menu" });
  await menu.press("Enter");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Home", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page).toHaveURL(/#about$/);
});

test("case study availability matches publication status", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator(".project")).toHaveCount(5);
  if (preview) {
    await expect(page.locator(".pending")).toHaveCount(3);
    await page.locator(".study").first().click();
    await expect(
      page.getByRole("heading", { name: "Technical architecture" }),
    ).toBeVisible();
    await page.getByText("← All projects").click();
    await expect(page).toHaveURL(/#projects$/);
  } else {
    await expect(page.locator("body")).not.toContainText(
      /placeholder|pending|preview/i,
    );
    await expect(
      page.locator(".study,.pending,#resume,#experience,#contact"),
    ).toHaveCount(0);
    expect((await request.get("/projects/kairo-ai")).status()).toBe(404);
  }
});

test("sticky navigation leaves section headings visible", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    const links = page.locator("#links a");
    for (const link of await links.all()) {
      if (width === 390)
        await page.getByRole("button", { name: "Open menu" }).click();
      const id = await link.getAttribute("href");
      await link.click();
      await expect(page.locator(id + " :is(h1,h2)").first()).toBeInViewport();
      const headerBottom = await page
        .locator("header")
        .evaluate((el) => el.getBoundingClientRect().bottom);
      await expect
        .poll(() =>
          page
            .locator(id + " :is(h1,h2)")
            .first()
            .evaluate((el) => el.getBoundingClientRect().top),
        )
        .toBeGreaterThanOrEqual(headerBottom);
    }
  }
  if (preview) {
    await expect(page.locator(".skill")).toHaveCount(5);
    await expect(page.locator("#experience .timeline")).toHaveCount(1);
  }
});
