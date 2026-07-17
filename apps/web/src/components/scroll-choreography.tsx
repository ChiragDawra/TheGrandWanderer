"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * All §3.4 scroll choreography in one scoped context (auto-reverted on
 * unmount via useGSAP — the #1 React+GSAP jank rule). Targets data-*
 * hooks so the sections themselves stay server components.
 *
 * Everything sits inside a prefers-reduced-motion matchMedia: with
 * motion off, no element is ever hidden or moved — CSS-only page.
 * Budget (§3.4): hero entrance ≤ 800ms total; micro moves 200–400ms.
 */
export function ScrollChoreography() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* Motion mode: header starts transparent over the hero and gains its
         panel via .is-scrolled (below). Without JS/motion it stays solid. */
      const header = document.querySelector("[data-site-header]");
      header?.classList.add("js-motion");

      /* ---- Hero entrance: 0.55s tween + 3×0.08s stagger ≈ 0.79s total ---- */
      gsap.from("[data-hero-item]", {
        y: 24,
        autoAlpha: 0,
        duration: 0.55,
        ease: "power2.out",
        stagger: 0.08,
        clearProps: "all",
      });

      /* ---- Hero scroll-out: content parallaxes up and dims as it leaves ---- */
      gsap.to("[data-hero-inner]", {
        y: -80,
        autoAlpha: 0.3,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "bottom 25%",
          scrub: true,
        },
      });
      gsap.to("[data-hero-glow]", {
        y: -120,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-hint]", {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "12% top",
          scrub: true,
        },
      });

      /* ---- Header: hairline + panel appear once the hero is left ---- */
      ScrollTrigger.create({
        start: 40,
        end: "max",
        toggleClass: { targets: "[data-site-header]", className: "is-scrolled" },
      });

      /* ---- Prose/section reveals: enter once, calm rise.
         opacity (not autoAlpha): visibility:hidden would drop headings/text
         from the accessibility tree and break axe heading-order. ---- */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      /* ---- Venn: scrub-linked draw-in, amber dot lands last ---- */
      const venn = gsap.timeline({
        scrollTrigger: {
          trigger: "[data-venn]",
          start: "top 85%",
          end: "top 35%",
          scrub: true,
        },
      });
      venn
        .from("[data-venn-circle]", {
          scale: 0.7,
          autoAlpha: 0,
          transformOrigin: "50% 50%",
          stagger: 0.15,
          ease: "power1.out",
        })
        .from("[data-venn-dot]", { scale: 0, autoAlpha: 0, ease: "back.out(2)" });

      return () => header?.classList.remove("js-motion");
    });

    /* ---- Horizontal work gallery: pin + scrub (desktop, motion only).
       Elsewhere the same track is a native snap-scroll carousel. ---- */
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const section = document.querySelector<HTMLElement>("[data-work]");
      const track = document.querySelector<HTMLElement>("[data-work-track]");
      if (!section || !track) return;

      section.classList.add("is-pinned");
      const distance = () => track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => section.classList.remove("is-pinned");
    });

    /* Font swaps change section heights — recompute trigger positions. */
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}
