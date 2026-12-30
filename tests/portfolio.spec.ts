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
        images: Array.from(document.images).filter(i => i.loading !== "lazy" || i.complete).every(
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
  await expect(page.locator(".project")).toHaveCount(3);
  if (preview) {
    await expect(page.locator(".pending")).toHaveCount(0);
    await page.locator(".study").first().click();
    await expect(
      page.getByRole("heading", { name: "Model evaluation" }),
    ).toBeVisible();
    await page.getByText("← All projects").click();
    await expect(page).toHaveURL(/#projects$/);
  } else {
    await expect(page.locator("body")).not.toContainText(
      /placeholder|pending|dev preview|preview layout/i,
    );
    await expect(page.locator(".pending")).toHaveCount(0);
    expect(
      (await request.get("/projects/student-performance-prediction-system")).status(),
    ).toBe(200);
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
    await expect(page.locator(".skill")).toHaveCount(7);
    await expect(page.locator("#experience article")).toHaveCount(3);
  }
});

test("contact links, resume preview and download use approved resources", async ({
  page,
  request,
}) => {
  await page.goto("/");
  for (const href of [
    "mailto:himanshusingh6654321@gmail.com",
    "https://github.com/HimanshuSingh2306",
    "https://www.linkedin.com/in/himanshu-singh-989b62373/",
  ]) {
    await expect(page.locator('#contact a[href="' + href + '"]')).toBeVisible();
  }
  const file = "/resume/himanshu-singh.pdf";
  await page.locator(".resume-action").click();
  await page.getByText("Preview resume", { exact: true }).click();
  const frame = page.locator("#resume iframe");
  await expect(frame).toBeVisible();
  await expect(frame).toHaveAttribute("src", file);
  await expect(
    page.getByRole("link", { name: /View Full Resume/ }),
  ).toHaveAttribute("href", file);
  const pdf = await request.get(file);
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()["content-type"]).toContain("application/pdf");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: /Download Resume/ }).click();
  const result = await download;
  expect(result.suggestedFilename()).toBe("himanshu-singh.pdf");
  expect(await result.failure()).toBeNull();
});

test("approved education, skills and project inventory", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(page.locator("#education .academic-score strong")).toHaveText([
    "CGPA 9.0/10",
    "87.8%",
    "93%",
  ]);
  await expect(page.locator("#education")).toContainText("Mathematics 98/100");
  await expect(page.locator(".skill")).toHaveCount(7);
  await expect(page.locator(".skill .tags li")).toHaveCount(39);
  await page.locator(".skill img, .project img").evaluateAll(async images => {
    for (const image of images) {
      image.scrollIntoView({ block: "center" });
      await (image as HTMLImageElement).decode();
    }
  });
  await expect(page.locator('img[src="/skills/cplusplus.webp"]')).toBeVisible();
  await expect(page.locator(".project h3")).toHaveText([
    "Student Performance Prediction System",
    "KAIRO AI",
    "ANVAYA Healthcare",
  ]);
  await expect(page.locator(".project .art small")).toHaveText(
    Array(2).fill("Concept artwork"),
  );
  for (const slug of ["student-expense-tracker", "android-java-firebase"]) {
    expect((await request.get("/projects/" + slug)).status()).toBe(404);
  }
  for (const href of await page
    .locator('a[href^="/"]')
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")!))) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
});

test("KAIRO AI study separates the team MVP from frontend previews", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await page
    .getByRole("link", { name: "View Case Study for KAIRO AI" })
    .click();
  await expect(page).toHaveURL(/projects\/kairo-ai$/);
  await expect(page.locator(".case-hero")).toContainText("Working MVP");
  await expect(page.locator(".facts")).toContainText("DevelopmentJune 2026");
  await expect(page.locator("#hackathon")).toContainText(
    "EVOLOTHON Grand Finale Participant",
  );
  await expect(page.locator("#hackathon")).not.toContainText("2026");
  await expect(page.locator(".modules article")).toHaveCount(4);
  await expect(page.locator("main")).toContainText(
    "Our team integrated an AI API",
  );
  await expect(page.locator("main")).not.toContainText(
    /pending|GitHub|Live demo/i,
  );
  for (const theme of ["dark", "light"]) {
    if (theme === "light")
      await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 840 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
  }
  await page.getByText("Back to projects").click();
  await expect(page).toHaveURL(/#projects$/);
  expect(errors).toEqual([]);
});

test("ANVAYA labels conceptual access and separates both consent outcomes", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/", { waitUntil: "networkidle" });
  await page
    .getByRole("link", { name: "View Case Study for ANVAYA Healthcare" })
    .click();
  await expect(page).toHaveURL(/projects\/anvaya-healthcare$/);
  await expect(page.locator(".role")).toHaveText("Prototype");
  await expect(page.locator("#hackathon")).toContainText(
    "Internal College Round",
  );
  await expect(page.locator(".facts")).toContainText("6 members");
  await expect(page.locator(".tags")).not.toContainText(
    /MongoDB|Node.js|JWT|FHIR/,
  );
  await expect(page.locator(".resources a")).toHaveCount(0);
  await expect(page.locator("figure figcaption")).toContainText(
    "conceptual healthcare workflow",
  );
  await expect(page.locator("figure li")).toHaveCount(5);
  const results = page.locator(".decisions div");
  await expect(results.first()).toContainText("only the approved records");
  await expect(results.last()).toContainText("no access");
  for (const theme of ["dark", "light"]) {
    if (theme === "light")
      await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 840 });
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <= innerWidth &&
            Array.from(
              document.querySelectorAll("figure,figure li,.decisions div"),
            ).every((el) => el.scrollWidth <= el.clientWidth + 1),
        ),
      ).toBeTruthy();
    }
  }
  await page.getByText("← All projects").click();
  await expect(page).toHaveURL(/#projects$/);
  expect(errors).toEqual([]);
});

test("prediction study shows repository results and original screens without a demo", async ({page}) => {
  await page.goto("/");
  const card = page.locator(".project").first();
  const result = card.locator("img");
  await expect(result).toHaveAttribute("loading", "lazy");
  await expect(result).toHaveAttribute("srcset", /[0-9]+w/);
  const source = await result.getAttribute("src");
  expect(new URL(source!, page.url()).searchParams.get("url")).toBe(
    "/projects/student-performance-prediction-system/5.png",
  );
  await expect(card).toContainText("Completed & Deployed");
  await expect(card).toContainText("0.7721");
  await expect(card.locator(".resources a")).toHaveCount(1);
  await card.locator(".study").click();
  await expect(page.locator(".resources a")).toHaveAttribute("href", "https://github.com/HimanshuSingh2306/1st_project");
  await expect(page.locator(".scores tbody tr")).toHaveText([
    "Linear RegressionMAE0.4477MSE3.3309RMSE1.8251R²0.7721",
    "Random Forest RegressorMAE1.0804MSE4.8672RMSE2.2062R²0.6670",
    "XGBoost RegressorMAE0.9206MSE4.7942RMSE2.1896R²0.6720",
  ]);
  await page.locator(".streamlit summary").press("Enter");
  const images = page.locator(".streamlit img");
  await expect(images).toHaveCount(5);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveJSProperty("complete", true);
    expect(await image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  for (const theme of ["dark","light"]) {
    if (theme === "light") await page.getByRole("button", {name:"Switch to light theme"}).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme",theme);
    for (const width of [320,390,768,1024,1440]) {
      await page.setViewportSize({width,height:850});
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
        Array.from(document.querySelectorAll(".scores,.scores td,.scores th,.streamlit")).every(el => el.scrollWidth <= el.clientWidth+1)),String(width)).toBeTruthy();
    }
  }
});

test("training separates projects and keeps private documents hidden", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const entries = page.locator("#experience article");
  await expect(entries.locator(".period strong")).toHaveText(["Netcamp Solutions Private Limited", "IBM PBEL", "IIHMF, MNNIT Allahabad"]);
  await expect(entries.nth(1)).toContainText("Grok API");
  await expect(entries.nth(1)).toContainText("₹4,000");
  await expect(entries.nth(1)).not.toContainText(/6,607|0.7721|Streamlit/);
  await expect(entries.first()).toContainText("approximately 35 beginner-level");
  await expect(entries.first().locator("time")).toHaveText(["9 Sept 2026", "9 Oct 2026"]);
  await expect(entries.locator(".training-meta span:last-child")).toHaveText([
    "4 certificates received", "Completion certificate received", "Completion certificate received",
  ]);
  await expect(page.locator('[href*="/certificates/"], [src*="/certificates/"]')).toHaveCount(0);
  await expect(entries.locator("a")).toHaveCount(1);
  for (const summary of await entries.locator("summary").all()) {
    await summary.focus();
    await summary.press("Enter");
    await expect(summary.locator("..").locator(".points")).toBeVisible();
    await summary.press("Space");
    await expect(summary.locator("..").locator(".points")).toBeHidden();
    await summary.press("Enter");
  }
  for (const theme of ["dark", "light"]) {
    if (theme === "light") await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    for (const width of [320, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 860 });
      expect(await entries.evaluateAll(items =>
        document.documentElement.scrollWidth <= innerWidth &&
        new Set(items.map(el => el.getBoundingClientRect().left)).size === 1 &&
        items.every(el => el.scrollWidth <= el.clientWidth + 1)
      ), theme + width).toBeTruthy();
    }
  }
  await entries.last().getByRole("link").click();
  await expect(page).toHaveURL(/projects\/student-performance-prediction-system$/);
  await expect(page.getByText(/Kaggle dataset/)).toBeVisible();
});

test("recognition, participation and metadata respect publication decisions", async ({ page }) => {
  await page.goto("/", {waitUntil: "networkidle"});
  const section = page.locator("#achievements");
  await expect(section.locator("article")).toHaveCount(3);
  await expect(section.locator("details")).toHaveCount(3);
  await expect(section).not.toContainText(/finalist|final round selection|winner/i);
  await expect(page.locator(".heading .mono")).toHaveText(
    Array.from({length: 9}, (_,i) => "/ 0" + (i+1))
  );
  await expect(page.locator("#education")).toContainText(/8.95\/10.*9.00\/10/);
  const learning = page.locator("#credentials");
  await expect(learning.locator("summary")).toHaveCount(7);
  await expect(learning.locator("a, iframe, img")).toHaveCount(0);
  for (const summary of await page.locator("#achievements summary, #credentials summary").all()) {
    await summary.press("Enter");
    await expect(summary.locator("..")).toHaveJSProperty("open", true);
    await summary.press("Space");
    await expect(summary.locator("..")).toHaveJSProperty("open", false);
    await summary.press("Enter");
  }
  await expect(section.locator('a[href="/projects/kairo-ai"]')).toBeVisible();
  await expect(section.locator('a[href="/projects/anvaya-healthcare"]')).toBeVisible();
  const records = learning.locator("[data-credential]");
  await expect(records).toHaveCount(9);
  expect(await records.evaluateAll(els => new Set(els.map(el => el.getAttribute("data-credential"))).size)).toBe(9);
  await expect(learning.locator('[data-credential="venturex"]')).toContainText("18 August 2026");
  await expect(learning.locator('[data-credential="uhack"]')).toContainText("17–18 March 2026");
  await expect(page.locator("#experience article").last()).toContainText("22 May 2026");
  for (const theme of ["dark","light"]) {
    if (theme === "light") await page.getByRole("button", {name:"Switch to light theme"}).click();
    for (const width of [320,390,768,1024,1051,1200,1440,1920]) {
      await page.setViewportSize({width,height:850});
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll("#credentials details,#achievements article,nav")].every(el => el.scrollWidth <= el.clientWidth+1)
      ), theme + width).toBe(true);
    }
  }
});
