/**
 * Throttled-mobile scrub trace (§7 loop rule: 60fps on a throttled mobile
 * profile). Emulates a 375×812 viewport with 4× CPU throttle, scrolls the
 * given range at a steady rate, and reports effective FPS + long frames.
 * Usage: node scripts/fps-trace.mjs [fromY] [toY] [durationMs] [url]
 */
import { chromium } from "playwright";

const [fromY = "0", toY = "4000", durationMs = "6000", url = "http://localhost:3000"] =
  process.argv.slice(2);

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 375, height: 812 },
  isMobile: true,
  hasTouch: true,
});
const cdp = await page.context().newCDPSession(page);
await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(1600);

const result = await page.evaluate(
  ([from, to, dur]) =>
    new Promise((resolve) => {
      const frames = [];
      let last = performance.now();
      const start = last;
      function tick(now) {
        frames.push(now - last);
        last = now;
        const t = Math.min((now - start) / dur, 1);
        window.scrollTo(0, from + (to - from) * t);
        if (t < 1) requestAnimationFrame(tick);
        else {
          const total = now - start;
          const fps = (frames.length / total) * 1000;
          const long = frames.filter((f) => f > 33.4).length;
          const worst = Math.max(...frames);
          resolve({ frames: frames.length, fps: +fps.toFixed(1), long, worst: +worst.toFixed(1) });
        }
      }
      requestAnimationFrame(tick);
    }),
  [Number(fromY), Number(toY), Number(durationMs)]
);

await browser.close();
console.log(JSON.stringify(result));
/* Pass bar: ≥55 effective fps and <5% frames over 2 vsyncs. */
const ok = result.fps >= 55 && result.long / result.frames < 0.05;
console.log(ok ? "FPS TRACE PASS" : "FPS TRACE FAIL");
process.exit(ok ? 0 : 1);
