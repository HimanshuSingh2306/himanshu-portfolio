import { expect, test } from "@playwright/test";

test("production home loads both local fonts and fits small screens", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Himanshu Singh" })).toBeVisible();
  const fonts = await page.evaluate(async () => {
    await document.fonts.ready;
    return Array.from(document.fonts).filter(f => f.status === "loaded").map(f => f.family);
  });
  expect(fonts.join()).toContain("Manrope");
  expect(fonts.join()).toContain("IBM Plex Mono");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  expect(errors).toEqual([]);
});

test("dark default and keyboard theme changes persist across reloads", async ({ page }) => {
  await page.goto("/");
  const body = page.locator("body");
  await expect(body).toHaveCSS("background-color", "rgb(12, 16, 20)");
  const toggle = page.getByRole("button", { name: "Switch to light theme" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(body).toHaveCSS("background-color", "rgb(248, 250, 249)");
  await page.reload();
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(toggle).toBeVisible();
  await page.reload();
  await expect(body).toHaveCSS("background-color", "rgb(12, 16, 20)");
});
