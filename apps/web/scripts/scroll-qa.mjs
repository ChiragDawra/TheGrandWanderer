/**
 * Scroll-position QA for the movie (§7 loop tooling).
 * Usage: node scripts/scroll-qa.mjs <outdir> <name> <y1,y2,...> [url] [WxH]
 * Screenshots the viewport at each absolute scroll offset (px) after letting
 * the scrub settle. Fails loudly on console errors / pageerrors.
 */
import { chromium } from "playwright";

const [outdir = ".", name = "scroll", list = "0", url = "http://localhost:3000", size = "1440x900"] =
  process.argv.slice(2);
const offsets = list.split(",").map(Number);
const [width, height] = size.split("x").map(Number);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(`console.error: ${m.text()}`));
page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1600); // entrance settles

for (const y of offsets) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
  await page.waitForTimeout(700); // scrub + smoothing settle
  await page.screenshot({ path: `${outdir}/${name}-y${y}.png` });
  console.log(`${outdir}/${name}-y${y}.png`);
}

await browser.close();
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("no console errors");
