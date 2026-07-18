"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOBILE_SCROLL_FACTOR, SCENES, type SceneId } from "./scene-config";
import type { SceneBuilder } from "./types";
import { buildS0 } from "./s0-title/timeline";
import { buildS1 } from "./s1-rooftop/timeline";
import { buildS2 } from "./s2-traversal/timeline";
import { skeletonIntro } from "./skeleton-intro";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* S0–S2 are real; remaining scenes run the skeleton intro until their gates land. */
const BUILDERS: Record<SceneId, SceneBuilder> = {
  s0: buildS0,
  s1: buildS1,
  s2: buildS2,
  s3: skeletonIntro,
  s4: skeletonIntro,
  s5: skeletonIntro,
  s6: skeletonIntro,
};

/**
 * The master sequence (§5): one scoped useGSAP context replacing
 * scroll-choreography at /. Each scene is a pinned full-viewport section
 * with a scrubbed timeline built by its own buildTimeline; this component
 * owns pinning, scroll budgets (scene-config), and the media gates.
 *
 * Under prefers-reduced-motion NEITHER condition matches — no pin, no
 * scrub, nothing hidden or moved: the server markup is the "Graphic
 * Novel" mode (§7.4), and Lenis is likewise skipped in SmoothScroll.
 */
export function MovieChoreography() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: "(prefers-reduced-motion: no-preference) and (min-width: 768px)",
        mobile: "(prefers-reduced-motion: no-preference) and (max-width: 767.98px)",
      },
      (ctx) => {
        const isMobile = Boolean(ctx.conditions?.mobile);
        const factor = isMobile ? MOBILE_SCROLL_FACTOR : 1;
        const cleanups: (() => void)[] = [];

        /* Header keeps its Sprint-2 behavior until the HUD replaces it (Gate D). */
        const header = document.querySelector("[data-site-header]");
        header?.classList.add("js-motion");
        ScrollTrigger.create({
          start: 40,
          end: "max",
          toggleClass: { targets: "[data-site-header]", className: "is-scrolled" },
        });

        for (const scene of SCENES) {
          const section = document.querySelector<HTMLElement>(`[data-scene="${scene.id}"]`);
          if (!section) continue;

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: () => `+=${(scene.scrollVh / 100) * window.innerHeight * factor}`,
              scrub: true,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              /* §5: will-change only while pinned. */
              onToggle: (self) => {
                section.style.willChange = self.isActive ? "transform" : "";
              },
            },
          });

          const cleanup = BUILDERS[scene.id]({ section, tl, isMobile });
          if (cleanup) cleanups.push(cleanup);
        }

        /* Font swaps change heights — recompute pin positions (Sprint-2 lesson). */
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          header?.classList.remove("js-motion");
          cleanups.forEach((fn) => fn());
        };
      }
    );
  });

  return null;
}
