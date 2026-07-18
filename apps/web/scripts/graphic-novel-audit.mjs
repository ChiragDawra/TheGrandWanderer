/**
 * §7.4 Graphic Novel audit: under prefers-reduced-motion the page must be a
 * plain document — no pinning, no hidden content. Fails if any pin spacer
 * exists or any non-decorative element inside a scene is invisible.
 */
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1200);

const result = await page.evaluate(() => {
  const pinSpacers = document.querySelectorAll(".pin-spacer").length;
  const letterboxVisible = [...document.querySelectorAll("[data-letterbox]")].some(
    (el) => getComputedStyle(el).display !== "none"
  );
  const hidden = [];
  for (const scene of document.querySelectorAll("[data-scene]")) {
    for (const el of scene.querySelectorAll("h1, h2, h3, p, li, a, dd, dt, input, textarea, button, label")) {
      if (el.closest("[aria-hidden='true'], [aria-hidden='']") || el.getAttribute("aria-hidden") !== null) continue;
      /* Empty live regions (form status) are legitimately blank until they announce. */
      if (el.getAttribute("aria-live") && (el.textContent || "").trim() === "") continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || Number(cs.opacity) === 0 || cs.display === "none") {
        hidden.push(`${el.tagName.toLowerCase()}: ${(el.textContent || "").trim().slice(0, 60)}`);
      }
    }
  }
  const sceneCount = document.querySelectorAll("[data-scene]").length;
  const h1 = document.querySelector("h1")?.textContent?.trim();
  return { pinSpacers, letterboxVisible, hidden, sceneCount, h1 };
});

await browser.close();
console.log(JSON.stringify({ ...result, pageErrors: errors }, null, 2));
const ok =
  result.pinSpacers === 0 &&
  !result.letterboxVisible &&
  result.hidden.length === 0 &&
  result.sceneCount === 7 &&
  errors.length === 0;
console.log(ok ? "GRAPHIC-NOVEL AUDIT PASS" : "GRAPHIC-NOVEL AUDIT FAIL");
process.exit(ok ? 0 : 1);
