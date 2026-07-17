"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Lenis inertial scroll, synced to GSAP's ticker so ScrollTrigger and the
 * smooth scroll share one clock (§3.4). Skipped entirely under
 * prefers-reduced-motion — native scrolling remains.
 *
 * Also restores deep-linked hashes (/#work from a case study): Next's
 * manual scroll restoration swallows the browser's native hash jump on a
 * fresh load, so we re-run it once layout has settled.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | undefined;
    let raf: ((time: number) => void) | undefined;

    if (!reduced) {
      lenis = new Lenis({ autoRaf: false, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      raf = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const { hash } = window.location;
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        // Two frames: one for hydration to settle, one for pin spacers.
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            if (lenis) lenis.scrollTo(target as HTMLElement, { immediate: true, force: true });
            else target.scrollIntoView();
          })
        );
      }
    }

    return () => {
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
    };
  }, []);

  return null;
}
