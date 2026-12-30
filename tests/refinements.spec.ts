import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

test("Resume and Contact keep distinct destinations across history", async ({page}) => {
  await page.goto("/", {waitUntil:"networkidle"});
  const current = page.locator("#links [aria-current]");
  await expect(page.locator("#home")).toContainText(/2029.*Generative AI internship/);
  await page.locator(".resume-action").click();
  await expect(current).toHaveText("Resume");
  await page.locator("#home").evaluate(el => el.scrollIntoView());
  await expect(current).toHaveText("Home");
  await page.locator(".resume-action").click();
  await expect(current).toHaveText("Resume");
  await page.locator('#links [href="#contact"]').click();
  await expect(current).toHaveText("Contact");
  await page.goBack();
  await expect(current).toHaveText("Resume");
  await page.goForward();
  await expect(current).toHaveText("Contact");
  await page.locator("#skills").evaluate(el => el.scrollIntoView());
  await expect(current).toHaveText("Skills");
});

test("copy email uses the visible address and handles permission denial", async ({page, context}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/", {waitUntil:"networkidle"});
  const button = page.getByRole("button", {name:"Copy Email"});
  const address = await page.locator("#contact a[href^=mailto]").getAttribute("href");
  await button.press("Enter");
  await expect(page.locator(".email [role=status]")).toHaveText("Email copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address?.slice(7));
  await page.evaluate(() => Object.defineProperty(navigator,"clipboard",{value:undefined}));
  await button.press("Space");
  await expect(page.locator(".email [role=status]")).toContainText("manually");
  await expect(page.locator(".email")).toContainText(address!.slice(7));
});

test("keyboard enlargement keeps document scrolling inside the viewer", async ({page}) => {
  await page.setViewportSize({width:320,height:640});
  await page.goto("/", {waitUntil:"networkidle"});
  const trigger = page.locator(".milestones .view-document");
  await trigger.press("Enter");
  await page.getByRole("button",{name:"Enlarge"}).press("Enter");
  const region = page.getByRole("region",{name:"Document preview"});
  await expect.poll(() => region.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
  await region.focus();
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => region.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole("button",{name:"Fit image"}).press("Enter");
  await expect.poll(() => region.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
