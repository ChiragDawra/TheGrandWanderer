/**
 * Visual verification harness (Sprint 1 loop tooling).
 * Usage: node scripts/screenshot.mjs <url> <outdir> [name]
 * Captures desktop (1440×900) and mobile (375×812) full-page shots and
 * fails loudly on any console error or pageerror.
 */
import { chromium } from "playwright";

const [url = "http://localhost:3000", outdir = ".", name = "page"] = process.argv.slice(2);

const browser = await chromium.launch();
const errors = [];
const shots = [];

for (const [label, viewport] of [
  ["desktop", { width: 1440, height: 900 }],
  ["mobile", { width: 375, height: 812 }],
]) {
  const page = await browser.newPage({ viewport });
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`[${label}] console.error: ${msg.text()}`);
  });
  page.on("pageerror", (err) => errors.push(`[${label}] pageerror: ${err.message}`));
  await page.goto(url, { waitUntil: "networkidle" });
  const path = `${outdir}/${name}-${label}.png`;
  await page.screenshot({ path, fullPage: true });
  shots.push(path);
  await page.close();
}

await browser.close();

console.log(shots.join("\n"));
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("no console errors");
