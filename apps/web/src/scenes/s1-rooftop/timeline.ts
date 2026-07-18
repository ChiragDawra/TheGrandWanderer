import { gsap } from "gsap";
import type { SceneBuilder } from "../types";

/**
 * S1 choreography (§4-S1). Scrub: three-plane parallax (sky slowest, city
 * mid, rooftop fast) + the holo panel "boot" (flicker → stable) across the
 * first ~12% of the pin, chips staggering in behind it. Time-based: gentle
 * idle float on the panel and a ≤3° pointer tilt (fine pointers only).
 * Transforms + opacity only (§3.4); opacity not autoAlpha (§7.4).
 */
export const buildS1: SceneBuilder = ({ section, tl, isMobile }) => {
  const sky = section.querySelector("[data-s1-sky]");
  const skylineLayers = section.querySelectorAll("[data-s1-sky] [data-skyline-layer]");
  const roof = section.querySelector("[data-s1-roof]");
  const panel = section.querySelector<HTMLElement>("[data-s1-panel]");
  const chips = section.querySelectorAll("[data-s1-chip]");
  const wanderer = section.querySelector("[data-s1-wanderer]");

  /* ---- Scrub: parallax descend onto the rooftop ---- */
  if (sky) tl.fromTo(sky, { yPercent: -4 }, { yPercent: 2, duration: 1 }, 0);
  skylineLayers.forEach((layer, i) => {
    tl.fromTo(layer, { yPercent: 6 + i * 3 }, { yPercent: 0, duration: 0.8 }, 0);
  });
  if (roof) tl.fromTo(roof, { yPercent: 30 }, { yPercent: 0, duration: 0.45, ease: "power1.out" }, 0);
  if (wanderer) {
    tl.fromTo(wanderer, { yPercent: 24, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3 }, 0.08);
  }

  /* ---- Scrub: panel boot — hologram flicker then lock (§4-S1) ---- */
  if (panel) {
    tl.fromTo(panel, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1, duration: 0.05 }, 0.06)
      .to(panel, { opacity: 0.3, duration: 0.015 }, 0.115)
      .to(panel, { opacity: 1, duration: 0.015 }, 0.13)
      .to(panel, { opacity: 0.55, duration: 0.012 }, 0.155)
      .to(panel, { opacity: 1, duration: 0.03 }, 0.167);
  }
  if (chips.length) {
    tl.from(chips, { y: 10, opacity: 0, duration: 0.06, stagger: 0.02 }, 0.2);
  }

  /* ---- Time-based: idle float + pointer tilt (desktop fine pointers) ---- */
  const idle = panel
    ? gsap.to(panel, { y: -6, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 })
    : null;

  let removeTilt: (() => void) | undefined;
  if (panel && !isMobile && window.matchMedia("(pointer: fine)").matches) {
    gsap.set(panel, { transformPerspective: 900 });
    const rx = gsap.quickTo(panel, "rotationX", { duration: 0.4, ease: "power2.out" });
    const ry = gsap.quickTo(panel, "rotationY", { duration: 0.4, ease: "power2.out" });
    const onMove = (e: PointerEvent) => {
      const r = panel.getBoundingClientRect();
      const nx = gsap.utils.clamp(-1, 1, ((e.clientX - r.left) / r.width) * 2 - 1);
      const ny = gsap.utils.clamp(-1, 1, ((e.clientY - r.top) / r.height) * 2 - 1);
      rx(ny * -3);
      ry(nx * 3);
    };
    const onLeave = () => {
      rx(0);
      ry(0);
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    removeTilt = () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }

  return () => {
    idle?.kill();
    removeTilt?.();
  };
};
