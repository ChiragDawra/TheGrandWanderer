import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import type { SceneBuilder } from "../types";

gsap.registerPlugin(SplitText);

/**
 * S0 choreography (§4-S0). Two parts:
 * 1. Entrance on load (not scrub): Anton char-slam ≤0.8s, one RGB-split
 *    pulse, letterbox bars slide in. autoSplit re-splits when Anton lands.
 * 2. Scrub while pinned: the title block scales back as the skyline planes
 *    rise at parallax rates — the camera "descends" into the city — and the
 *    letterbox bars release at the scene's end.
 * Transforms + opacity only (§3.4).
 */
export const buildS0: SceneBuilder = ({ section, tl, isMobile }) => {
  const titleMain = section.querySelector("[data-s0-title-main]");
  const ghosts = section.querySelectorAll("[data-s0-split]");
  const identity = section.querySelector("[data-s0-identity]");
  const inner = section.querySelector("[data-scene-inner]");
  const skyline = section.querySelector("[data-s0-skyline]");
  const layers = section.querySelectorAll("[data-skyline-layer]");
  const barTop = document.querySelector("[data-letterbox-top]");
  const barBottom = document.querySelector("[data-letterbox-bottom]");

  /* ---- Entrance (load) ---- */
  let split: SplitText | undefined;
  if (titleMain) {
    split = SplitText.create(titleMain, {
      type: "chars",
      mask: "chars",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 115,
          rotate: 5,
          duration: 0.45,
          stagger: 0.028,
          ease: "power4.out",
        }),
    });
  }

  const entrance = gsap.timeline({ delay: 0.1 });
  if (ghosts.length === 2) {
    /* One RGB-split pulse right after the slam settles (§4-S0). */
    entrance
      .to(ghosts, { opacity: 0.85, duration: 0.09 }, 0.72)
      .to(ghosts[0], { x: -7, duration: 0.09 }, 0.72)
      .to(ghosts[1], { x: 7, duration: 0.09 }, 0.72)
      .to(ghosts, { opacity: 0, x: 0, duration: 0.2 }, 0.84);
  }
  if (identity) {
    entrance.from(identity, { y: 18, opacity: 0, duration: 0.4, ease: "power2.out" }, 0.6);
  }
  if (barTop && barBottom) {
    /* The bars park off-screen via Tailwind translate classes (the CSS
       `translate` property). GSAP folds that into its own `y` on first
       touch, so zero `y` explicitly or the bars keep a phantom −100%. */
    gsap.set(barTop, { y: 0, yPercent: -100 });
    gsap.set(barBottom, { y: 0, yPercent: 100 });
    entrance.to([barTop, barBottom], { yPercent: 0, duration: 0.5, ease: "power2.out" }, 0.2);
  }

  /* ---- Scrub (pinned) ---- */
  if (inner) {
    tl.to(inner, { scale: 0.86, y: "-10svh", duration: 0.55, ease: "power1.in" }, 0);
  }
  if (skyline) {
    tl.from(skyline, { opacity: 0, duration: 0.35, ease: "none" }, 0.05);
  }
  /* Parallax descend: far planes drift little, near planes rise most.
     Mobile stages only 2 planes (§5) — CSS hides the middle two. */
  layers.forEach((layer, i) => {
    const depth = isMobile ? (i < 2 ? 0 : 1) : i;
    tl.from(layer, { yPercent: 14 + depth * 16, duration: 0.7, ease: "power1.out" }, 0.05);
  });
  if (barTop && barBottom) {
    tl.to(barTop, { yPercent: -100, duration: 0.15, ease: "power1.in" }, 0.82);
    tl.to(barBottom, { yPercent: 100, duration: 0.15, ease: "power1.in" }, 0.82);
  }

  return () => {
    entrance.kill();
    split?.revert();
  };
};
