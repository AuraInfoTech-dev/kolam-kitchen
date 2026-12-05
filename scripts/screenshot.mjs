// Section screenshots for QA.
// Usage: node scripts/screenshot.mjs <sectionNumber> <sectionId> <slug> [url]
// Saves screenshots/<n>-<slug>-<width>.png at 375 and 1280 wide.
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const [n, id, slug, url = "http://localhost:3000", widthsArg] = process.argv.slice(2);
const widths = widthsArg ? widthsArg.split(",").map(Number) : [375, 1280];
await mkdir("screenshots", { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const errors = [];
for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: width < 768 ? 812 : 900 }, deviceScaleFactor: 1 });
  page.on("console", (m) => m.type() === "error" && errors.push(`[${width}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[${width}] ${e.message}`));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Scroll through the page so whileInView reveals fire, then return
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 300) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
  });
  const out = `screenshots/${n}-${slug}-${width}.png`;
  if (id === "navbar") {
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1600);
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width, height: width < 768 ? 812 : 900 } });
    // Second shot: scrolled state (solid + blur) and, on mobile, the open drawer
    await page.evaluate(() => window.scrollTo(0, 900));
    await page.waitForTimeout(600);
    await page.screenshot({ path: `screenshots/${n}-${slug}-scrolled-${width}.png`, clip: { x: 0, y: 0, width, height: 160 } });
    if (width < 1024) {
      await page.click('button[aria-controls="mobile-drawer"]');
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `screenshots/${n}-${slug}-drawer-${width}.png` });
    }
  } else {
    const el = page.locator(id === "hero" ? "#top" : `#${id}`).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1800);
    // Full-page crop so the fixed navbar doesn't overlap the section
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const box = await el.evaluate((n) => {
      const r = n.getBoundingClientRect();
      return { x: 0, y: r.top + window.scrollY, width: document.documentElement.clientWidth, height: r.height };
    });
    await page.screenshot({ path: out, fullPage: true, clip: box });
  }
  console.log("saved", out);
  await page.close();
}
await browser.close();
if (errors.length) {
  console.log("CONSOLE ERRORS:\n" + errors.join("\n"));
  process.exitCode = 1;
}
