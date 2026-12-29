// Render once from the local portfolio. No browser runs during a site build or request.
import { chromium } from "@playwright/test";
import { readFileSync, mkdirSync } from "node:fs";

const data = (path, type) => "data:" + type + ";base64," + readFileSync(path).toString("base64");
const mark = data("src/app/icon.svg", "image/svg+xml");
const sans = data("node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2", "font/woff2");
const mono = data("node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", "font/woff2");
const ml = "student-performance-prediction-system";
const cards = [
  ["home", "Portfolio", "", "AI/ML and Software Development"],
  [ml, "Machine learning", "Predicting exam scores", "Python  /  Linear Regression  /  Streamlit"],
  ["kairo-ai", "Working MVP", "AI-powered student workspace", "Frontend development  /  Team project"],
  ["anvaya-healthcare", "Prototype", "Consent-based health record access", "Frontend development  /  ABHA research"],
];

mkdirSync("public/social", { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const site = await browser.newPage();
  await site.goto("http://localhost:3001/");
  const name = (await site.locator("h1").textContent()).replace(/\.$/, "");
  const role = await site.locator(".hero h2").textContent();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [slug, label, subtitle, footer] of cards) {
    const home = slug === "home";
    const project = site.locator('.project:has(a[href="/projects/' + slug + '"])');
    const title = home ? name : await project.locator("h3").textContent();
    const art = slug === ml
      ? '<img src="' + data("public/projects/" + ml + "/5.png", "image/png") + '">'
      : await (home ? site.locator(".blueprint") : project.locator(".art svg")).evaluate(el => el.outerHTML);
    await page.setContent(`<style>
      @font-face{font-family:Manrope;src:url(${sans});font-weight:200 800}
      @font-face{font-family:Plex;src:url(${mono})}
      body{--canvas:#0c1014;--accent:#83f5c2;background:var(--canvas);color:#f4f6f8;margin:0 60px;font:700 28px Manrope}
      header,footer{display:flex;align-items:center;gap:15px;height:108px;border-bottom:1px solid #303944}
      header img{width:56px;border:1px solid #406052;border-radius:14px}
      span,footer,small{font:24px Plex;color:var(--accent)}
      span{margin-left:auto;text-transform:uppercase;letter-spacing:2px}
      section{height:412px;display:flex;align-items:center}
      div{width:610px;flex:none}
      strong{display:block;font-size:${slug === ml ? 66 : 85}px;letter-spacing:-.055em;line-height:1.06;text-wrap:balance}
      p{color:#bdc9d3;font-size:34px;line-height:1.24;margin:24px 0 0;text-wrap:balance}
      aside{width:470px;position:relative;display:grid;place-items:center;color:var(--accent)}
      aside img{width:459px;border-radius:14px}
      svg{width:700px;position:absolute;fill:none;stroke:currentColor;stroke-width:.85}
      .blueprint{width:430px;stroke:none}
      small{position:absolute;top:154px;color:#bdc9d3;font-size:18px}
      footer{border-top:1px solid #303944;border-bottom:none;font-size:27px}
    </style>
    <header><img src="${mark}">${home ? "Class of 2029" : name}<span>${label}</span></header>
    <section><div><strong>${title}</strong><p>${home ? role : subtitle}</p></div>
    <aside>${art}${home || slug === ml ? "" : "<small>Concept artwork</small>"}</aside></section>
    <footer>${footer}</footer>`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "public/social/" + slug + ".png" });
  }
  for (const [size, file] of [[32, "icon1"], [192, "icon2"], [180, "apple-icon"]]) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent('<body style="margin:0"><img width="' + size + '" src="' + mark + '">');
    await page.screenshot({ path: "src/app/" + file + ".png", omitBackground: true });
  }
} finally {
  await browser.close();
}
