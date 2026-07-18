import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";
import Skyline from "./skyline";

const scene = SCENES[0];

/**
 * S0 — Title card (§4-S0). Black screen, CHIRAG DAWRA slams in (Anton), the
 * dusk skyline fades in below as the camera "descends". The H1 is real text:
 * it is the page's LCP element and the SEO h1. Reduced-motion still: title +
 * identity line + skyline, fully visible, no letterbox.
 */
export function SceneS0() {
  return (
    <SceneShell scene={scene} className="bg-night items-center text-center">
      <div data-scene-inner className="relative z-10 px-6">
        {/* Ghost copies sit OUTSIDE the h1 so the SEO heading text stays
            exactly "Chirag Dawra" — the split layers are pure decoration. */}
        <div
          data-s0-title
          className="font-title text-ink relative text-[clamp(3rem,12vw,9.5rem)] leading-[0.95] tracking-wide uppercase"
        >
          {/* RGB-split ghost layers (§3.4): cyan/magenta copies, transform-only
              pulses. Hidden until the motion timeline fires; decorative. */}
          <span
            data-s0-split="cyan"
            aria-hidden
            className="text-holo absolute inset-0 opacity-0 mix-blend-screen"
          >
            Chirag Dawra
          </span>
          <span
            data-s0-split="magenta"
            aria-hidden
            className="text-dusk-magenta absolute inset-0 opacity-0 mix-blend-screen"
          >
            Chirag Dawra
          </span>
          <h1 id="s0-heading" data-s0-title-main className="relative">
            Chirag Dawra
          </h1>
        </div>

        <p
          data-s0-identity
          className="text-ink-muted mx-auto mt-6 max-w-xl text-base tracking-wide md:text-lg"
        >
          <Placeholder>
            One-line identity — SDE · AI engineer · builds cinematic web. From §9.
          </Placeholder>
        </p>
      </div>

      {/* Code-authored dusk skyline (§6 asset pipeline) — the camera descends
          into it on scrub. Middle planes drop on mobile (§5: 2 layers). */}
      <div data-s0-skyline aria-hidden className="absolute inset-x-0 bottom-0 h-[45svh] [&_[data-skyline-layer='2']]:hidden [&_[data-skyline-layer='3']]:hidden md:[&_[data-skyline-layer='2']]:block md:[&_[data-skyline-layer='3']]:block">
        <Skyline className="h-full w-full" />
      </div>

      {/* HR mercy (§4 chrome): jump straight to the work. Real anchor, tabbable. */}
      <a
        data-s0-skip
        href="#work"
        className="text-ink-muted hover:text-ink absolute right-6 bottom-6 z-10 text-xs tracking-[0.3em] uppercase transition-colors duration-200 md:right-8 md:bottom-8"
      >
        Skip intro ↓
      </a>
    </SceneShell>
  );
}
