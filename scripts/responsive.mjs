// Full-page responsive + reduced-motion QA.
// Usage: node scripts/responsive.mjs [url]
// Saves screenshots/responsive-<width>.png and screenshots/reduced-motion-375.png,
// and reports console errors, horizontal overflow and keyboard focus order.
import { chromium } from "playwright-core";

const url = process.argv[2] || "http://localhost:3000";
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/chromium", args: ["--no-sandbox"] });
const errors = [];

async function capture(width, { reducedMotion = "no-preference", name } = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
  page.on("console", (m) => m.type() === "error" && errors.push(`[${width}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[${width}] ${e.message}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 300) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 250));
    }
  });
  await page.waitForTimeout(1500);
  const hidden = await page.evaluate(() =>
    [...document.querySelectorAll("main *, footer *")].filter((e) => getComputedStyle(e).opacity === "0" && !e.closest("svg")).length,
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const out = `screenshots/${name || `responsive-${width}`}.png`;
  await page.screenshot({ path: out, fullPage: true });
  console.log(`saved ${out}  horizontal overflow: ${overflow}px  unrevealed elements: ${hidden}`);
  return page;
}

for (const w of [375, 768, 1280, 1920]) await (await capture(w)).close();

// Reduced motion: page must be fully visible with no parallax or badge rotation
const rm = await capture(375, { reducedMotion: "reduce", name: "reduced-motion-375" });
const anim = await rm.evaluate(() => getComputedStyle(document.querySelector(".animate-spin-slow")).animationDuration);
console.log("reduced-motion badge animation-duration:", anim);
await rm.close();

// Keyboard: first focusable elements in tab order
const kb = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await kb.goto(url, { waitUntil: "networkidle" });
const order = [];
for (let i = 0; i < 10; i++) {
  await kb.keyboard.press("Tab");
  order.push(await kb.evaluate(() => {
    const el = document.activeElement;
    const outline = getComputedStyle(el).outlineStyle;
    return `${el.tagName.toLowerCase()}:"${(el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 30)}" outline=${outline}`;
  }));
}
console.log("tab order:\n  " + order.join("\n  "));
await kb.close();
await browser.close();
console.log(errors.length ? "CONSOLE ERRORS:\n" + errors.join("\n") : "No console errors");
