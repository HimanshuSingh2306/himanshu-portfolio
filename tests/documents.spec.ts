import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const files = {
  pbel: "ibm-generative-ai-internship.pdf",
  mnnit: "mnnit-ai-ml-internship.webp",
  "netcamp-1": "netcamp-industrial-training.webp",
  "netcamp-2": "netcamp-android-core-java.webp",
  "netcamp-3": "netcamp-summer-internship.webp",
  "netcamp-4": "netcamp-network-management.webp",
  uhack: "uhack-4-certificate.webp",
  yes: "yes-plus-certificate.webp",
  venturex: "venturex-certificate.webp",
};

test("only requested credentials load, with accessible controls and PDF fallback", async ({page, request}) => {
  test.setTimeout(60000);
  const requests: string[] = [];
  page.on("request", r => {
    if (/\/(certificates|achievements)\//.test(r.url())) requests.push(r.url());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  expect(requests).toEqual([]);
  const dialog = page.getByRole("dialog");
  for (const summary of await page.locator("#credentials summary").all()) await summary.press("Enter");
  const buttons = page.locator("#credentials .view-document");
  await expect(buttons).toHaveCount(9);
  expect(requests).toEqual([]);
  for (const [id, file] of Object.entries(files)) {
    const path = "/certificates/" + file;
    const row = page.locator('[data-credential="' + id + '"]');
    const button = row.getByRole("button", {name: /View Certificate/});
    await button.press("Enter");
    await expect(dialog).toHaveAccessibleName(await row.locator("h3").innerText());
    const close = dialog.getByRole("button", {name:"Close viewer"});
    await expect(close).toBeFocused();
    await expect(page.locator("html")).toHaveCSS("overflow","hidden");
    await page.keyboard.press("Shift+Tab");
    await expect(dialog.locator("a").last()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    await expect(dialog.locator("a").first()).toHaveAttribute("href", path);
    expect((await request.get(path)).status()).toBe(200);
    if (id === "pbel") {
      await expect(dialog.locator("iframe")).toHaveAttribute("src", path + "#view=FitH");
      const download = page.waitForEvent("download");
      await dialog.getByText("Download PDF").click();
      const result = await download;
      expect(result.suggestedFilename()).toBe(file);
      expect(await result.failure()).toBeNull();
    } else {
      const img = dialog.locator("img");
      await expect(img).toHaveAttribute("src", path);
      await img.evaluate(el => (el as HTMLImageElement).decode());
    }
    await page.keyboard.press("Escape");
    await expect(button).toBeFocused();
    await expect(dialog).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveCSS("overflow","hidden");
  }
});

test("timeline and event shortcuts select the correct reviewed files", async ({page}) => {
  await page.goto("/", {waitUntil:"networkidle"});
  const dialog = page.getByRole("dialog");
  const actions = page.locator("#experience .view-document");
  await expect(actions).toHaveCount(3);
  await actions.first().click();
  const select = dialog.locator("select");
  for (const i of [1,2,3,4] as const) {
    await select.selectOption(String(i-1));
    await expect(dialog.locator("img")).toHaveAttribute("src", "/certificates/" + files[`netcamp-${i}`]);
  }
  await dialog.getByRole("button", {name:"Close viewer"}).click();
  await actions.nth(1).click();
  await expect(dialog.locator("iframe")).toHaveAttribute("src", /ibm-generative/);
  await dialog.getByRole("button", {name:"Close viewer"}).click();
  await actions.last().click();
  await expect(dialog.locator("img")).toHaveAttribute("src", /mnnit-ai/);
  await dialog.getByRole("button", {name:"Close viewer"}).click();
  for (const [event,file] of [["VentureX",files.venturex],["UHack",files.uhack]] as const) {
    const entry=page.locator(".participation").filter({hasText:event});
    await entry.locator("summary").click();
    await entry.locator(".view-document").click();
    await expect(dialog.locator("img")).toHaveAttribute("src","/certificates/"+file);
    await dialog.getByRole("button", {name:"Close viewer"}).click();
  }
  const photo = page.locator(".event-photo img");
  await photo.scrollIntoViewIfNeeded();
  await photo.evaluate(el => (el as HTMLImageElement).decode());
  await expect(photo).toHaveAttribute("src","/achievements/iit-ism-dhanbad-campus.webp");
  await expect(photo).toHaveAttribute("loading","lazy");
});

// Isolate viewport changes so one slow PDF process cannot consume the next check's budget.
for (const theme of ["dark", "light"]) {
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    test(`${theme} image and PDF viewer at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: width < 400 ? 650 : 900 });
      await page.goto("/", { waitUntil: "networkidle" });
      if (theme === "light") {
        await page.getByRole("button", { name: "Switch to light theme" }).click();
      }
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await page.locator("#credentials summary").first().click();
      const dialog = page.getByRole("dialog");
      for (const selector of [".milestones .view-document", '[data-credential="pbel"] .view-document']) {
        const trigger = page.locator(selector);
        await trigger.click();
        await expect(dialog).toBeVisible();
        if (selector.startsWith(".milestones")) {
          const image = dialog.locator("img");
          await expect(image).toHaveAttribute("src", "/achievements/academic-appreciation-letter.webp");
          await image.evaluate(el => (el as HTMLImageElement).decode());
          await expect(image).toHaveCSS("object-fit", "contain");
        } else {
          await expect(dialog.locator("iframe")).toHaveAttribute("src", "/certificates/" + files.pbel + "#view=FitH");
          await expect(dialog.getByText("Open PDF")).toBeVisible();
        }
        expect(await dialog.evaluate(el =>
          el.scrollWidth <= el.clientWidth + 1 &&
          el.getBoundingClientRect().bottom <= innerHeight + 1 &&
          el.getBoundingClientRect().width <= innerWidth &&
          document.documentElement.scrollWidth <= innerWidth
        )).toBe(true);
        await dialog.getByRole("button", { name: "Close viewer" }).click();
        await expect(dialog).toHaveCount(0);
        await expect(trigger).toBeFocused();
      }
    });
  }
}
