import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import type { SceneBuilder } from "../types";
import { S2_BEATS } from "./config";
import { BILLBOARD_RECT } from "./city-world";

gsap.registerPlugin(MotionPathPlugin, DrawSVGPlugin);

/** Parallax rate per city strip, far → near (§4-S2). */
const LAYER_RATES: Record<string, number> = { "1": 0.25, "2": 0.5, "3": 0.8, "4": 1 };

const CLIP_CLOSED = "polygon(12% 0%, 12% 0%, 4% 100%, 4% 100%)";
const CLIP_OPEN = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

/**
 * S2 — the traversal (§4-S2). One scrubbed timeline of 100 units:
 * a `progress` proxy translates the four strips at their parallax rates,
 * so slow-mo beats are just flat spans on the proxy (scroll dilation) while
 * a comic panel clip-paths in over a halftone burst. The Wanderer rides a
 * MotionPath arc chain with pendulum rotation; web lines DrawSVG ahead of
 * each swing; mid-run the billboard yank scales the world toward the panel
 * (§4-S2 web-grab). Transforms/opacity/clip-path only (§3.4 toolkit).
 */
export const buildS2: SceneBuilder = ({ section, tl, isMobile }) => {
  const world = section.querySelector<HTMLElement>("[data-s2-world]");
  const layers = section.querySelectorAll<SVGElement>("[data-s2-layer]");
  const billboard = section.querySelector<HTMLElement>("[data-s2-billboard]");
  const wanderer = section.querySelector<HTMLElement>("[data-s2-wanderer]");
  const night = section.querySelector("[data-s2-night]");
  const heading = section.querySelector("[data-s2-heading]");
  const inner = section.querySelector("[data-scene-inner]");
  const beats = section.querySelectorAll<HTMLElement>("[data-s2-beat]");
  const bursts = section.querySelectorAll<HTMLElement>("[data-s2-burst]");
  const speed = section.querySelector("[data-s2-speed]");
  const lines = section.querySelectorAll<SVGPathElement>("[data-s2-line]");
  if (!world) return;

  section.classList.add("s2-cinema");

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const travel = world.offsetWidth - vw;

  /* Grab progress is geometry, not a magic number: the world progress at
     which the billboard (riding layer 3) is centered in the viewport. */
  const bbLocal =
    ((BILLBOARD_RECT.x + BILLBOARD_RECT.width / 2) / 4800) * world.offsetWidth;
  const grabAt = gsap.utils.clamp(0.1, 0.95, (bbLocal - vw / 2) / (travel * LAYER_RATES["3"]));

  /* ---- The dilation engine: proxy progress → strip transforms ---- */
  const proxy = { p: 0 };
  const setters = [...layers].map((layer) => {
    const rate = LAYER_RATES[layer.dataset.s2Layer ?? "4"] ?? 1;
    const set = gsap.quickSetter(layer, "x", "px");
    return (p: number) => set(-travel * rate * p);
  });
  if (billboard) {
    const set = gsap.quickSetter(billboard, "x", "px");
    setters.push((p: number) => set(-travel * LAYER_RATES["3"] * p));
  }
  const render = () => setters.forEach((fn) => fn(proxy.p));

  /* ---- Piecewise progress: travel segments + flat slow-mo spans ---- */
  const BEAT_UNITS = 7;
  const GRAB_UNITS = 9;
  type Span = { from: number; to: number; hold?: "beat" | "grab"; index?: number };
  const stops: Span[] = [];
  let prev = 0;
  const marks = [
    ...S2_BEATS.map((b, i) => ({ at: b.at, hold: "beat" as const, index: i })),
    { at: grabAt, hold: "grab" as const, index: -1 },
  ].sort((a, b) => a.at - b.at);
  for (const m of marks) {
    /* grabAt is viewport-derived, so it can land on top of a beat mark —
       nudge any overlapping mark forward to keep travel spans positive. */
    const at = Math.max(m.at, prev + 0.02);
    stops.push({ from: prev, to: at });
    stops.push({ from: at, to: at + 0.015, hold: m.hold, index: m.index });
    prev = at + 0.015;
  }
  stops.push({ from: prev, to: 1 });

  const travelUnits = 100 - marks.length * BEAT_UNITS - (GRAB_UNITS - BEAT_UNITS);
  const totalDelta = stops.filter((s) => !s.hold).reduce((a, s) => a + (s.to - s.from), 0);

  let cursor = 0;
  const holdWindows: { at: number; units: number; hold: "beat" | "grab"; index: number }[] = [];
  for (const span of stops) {
    if (span.hold) {
      const units = span.hold === "grab" ? GRAB_UNITS : BEAT_UNITS;
      holdWindows.push({ at: cursor, units, hold: span.hold, index: span.index ?? -1 });
      tl.to(proxy, { p: span.to, duration: units, ease: "none", onUpdate: render }, cursor);
      cursor += units;
    } else {
      const units = (travelUnits * (span.to - span.from)) / totalDelta;
      tl.to(proxy, { p: span.to, duration: units, ease: "none", onUpdate: render }, cursor);
      cursor += units;
    }
  }

  /* ---- Entry: heading hands off to the film ---- */
  if (inner) tl.from(inner, { y: 40, opacity: 0, duration: 2, ease: "power1.out" }, 0);
  if (heading) {
    /* immediateRender beats the .s2-cinema opacity:0 from first paint, so the
       heading rides the inner rise instead of popping in at unit 3. */
    tl.fromTo(
      heading,
      { opacity: 1 },
      { opacity: 0, duration: 2.5, ease: "power1.in", immediateRender: true },
      3
    );
  }

  /* ---- Night falls across the journey ---- */
  if (night) tl.to(night, { opacity: 1, duration: 55, ease: "none" }, 30);

  /* ---- Beat panels: comic wipe + halftone burst, speed lines drop ---- */
  beats.forEach((card, i) => {
    const win = holdWindows.find((w) => w.hold === "beat" && w.index === i);
    if (!win) return;
    gsap.set(card, { xPercent: -50, yPercent: -50, clipPath: CLIP_CLOSED, rotation: i % 2 ? 2 : -2 });
    tl.to(card, { opacity: 1, clipPath: CLIP_OPEN, duration: 1.4, ease: "power3.out" }, win.at + 0.4)
      .to(card, { rotation: 0, duration: win.units - 2.2, ease: "sine.out" }, win.at + 0.4)
      .to(card, { opacity: 0, clipPath: CLIP_CLOSED, duration: 1, ease: "power2.in" }, win.at + win.units - 1.2);
    const burst = bursts[i];
    if (burst) {
      gsap.set(burst, { scale: 0.6 });
      tl.to(burst, { opacity: 1, scale: 1, duration: 0.9, ease: "back.out(2)" }, win.at + 0.3)
        .to(burst, { opacity: 0, duration: 0.8 }, win.at + win.units - 1);
    }
    if (speed) {
      tl.to(speed, { opacity: 0.1, duration: 0.6 }, win.at)
        .to(speed, { opacity: 1, duration: 1 }, win.at + win.units - 0.8);
    }
  });

  /* ---- Web lines: draw ahead, release behind, one per travel leg ---- */
  lines.forEach((line, i) => {
    const leg = holdWindows[i]?.at ?? cursor;
    const start = i === 0 ? 1.5 : (holdWindows[i - 1]?.at ?? 0) + (holdWindows[i - 1]?.units ?? 0);
    const dur = Math.max(leg - start, 2);
    gsap.set(line, { drawSVG: "0% 0%" });
    tl.to(line, { drawSVG: "0% 100%", duration: dur * 0.25, ease: "power2.out" }, start)
      .to(line, { drawSVG: "100% 100%", duration: dur * 0.3, ease: "power1.in" }, start + dur * 0.6);
  });

  /* ---- The Wanderer: arc chain + pendulum from the grip point ---- */
  if (wanderer) {
    const dip = vh * (isMobile ? 0.12 : 0.18);
    gsap.set(wanderer, { transformOrigin: "62% 10%" });
    tl.to(wanderer, {
      motionPath: {
        path: [
          { x: 0, y: 0 },
          { x: vw * 0.02, y: dip },
          { x: 0, y: -dip * 0.35 },
          { x: vw * 0.03, y: dip * 0.9 },
          { x: -vw * 0.01, y: -dip * 0.3 },
          { x: vw * 0.02, y: dip },
          { x: 0, y: -dip * 0.25 },
          { x: vw * 0.015, y: dip * 0.8 },
          { x: 0, y: 0 },
        ],
        curviness: 1.6,
      },
      duration: 100,
      ease: "none",
    }, 0);
    tl.to(
      wanderer,
      {
        keyframes: [
          { rotation: -10, duration: 11 },
          { rotation: 12, duration: 12 },
          { rotation: -13, duration: 13 },
          { rotation: 11, duration: 12 },
          { rotation: -9, duration: 13 },
          { rotation: 12, duration: 13 },
          { rotation: -8, duration: 13 },
          { rotation: 4, duration: 13 },
        ],
        ease: "sine.inOut",
      },
      0
    );
  }

  /* ---- Web-grab: the camera yanks toward the billboard (§4-S2) ---- */
  const grab = holdWindows.find((w) => w.hold === "grab");
  const hook = section.querySelector("[data-s2-hook]");
  if (grab && billboard) {
    /* World-local point of the billboard center at grab progress — valid
       because the world div carries the strips' exact 8:1 aspect. */
    const bbCenter = bbLocal - travel * LAYER_RATES["3"] * grabAt;
    const bbMiddle = ((BILLBOARD_RECT.y + BILLBOARD_RECT.height / 2) / 600) * world.offsetHeight;
    gsap.set(world, { transformOrigin: `${bbCenter}px ${bbMiddle}px` });
    tl.to(world, { scale: isMobile ? 1.12 : 1.14, duration: 2.2, ease: "power3.out" }, grab.at + 0.6)
      .to(world, { scale: 1, duration: 2.4, ease: "power2.inOut" }, grab.at + grab.units - 2.6);
    /* The tile reads at the yank, then releases (§4-S2) — opacity only (§7.3). */
    if (hook) {
      gsap.set(hook, { opacity: 0.35 });
      tl.to(hook, { opacity: 1, duration: 1.4, ease: "power2.out" }, grab.at + 0.6)
        .to(hook, { opacity: 0.2, duration: 2, ease: "power1.in" }, grab.at + grab.units - 2.2);
    }
    if (speed) {
      tl.to(speed, { opacity: 0.08, duration: 0.5 }, grab.at)
        .to(speed, { opacity: 1, duration: 1 }, grab.at + grab.units - 0.9);
    }
  }

  return () => {
    section.classList.remove("s2-cinema");
  };
};
