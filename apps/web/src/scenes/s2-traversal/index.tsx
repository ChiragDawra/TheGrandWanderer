import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";
import { S2_BEATS, S2_HOOK_COPY } from "./config";
import CityWorld from "./city-world";
import { BILLBOARD_RECT } from "./city-world";
import { Wanderer } from "../wanderer";

const scene = SCENES[2];

/**
 * S2 — Traversal (§4-S2), the centerpiece. Default (no JS / reduced motion):
 * a readable Graphic Novel spread — heading, beat cards in a grid, hook
 * line. Motion mode adds `.s2-cinema` (via buildS2) and the SAME beat cards
 * become the slow-mo comic panels over the scrolling night city; the hook
 * line rides the billboard inside the world (decorative aria-hidden copy —
 * the accessible source stays in flow).
 */
export function SceneS2() {
  /* Billboard face as % of the 4800×600 world strip — DOM text overlay. */
  const bb = {
    left: `${(BILLBOARD_RECT.x / 4800) * 100}%`,
    top: `${(BILLBOARD_RECT.y / 600) * 100}%`,
    width: `${(BILLBOARD_RECT.width / 4800) * 100}%`,
    height: `${(BILLBOARD_RECT.height / 600) * 100}%`,
  };

  return (
    <SceneShell scene={scene} className="bg-gradient-to-b from-[var(--dusk-indigo)] via-[var(--dusk-violet)] to-[var(--ink)]">
      {/* Night falls across the journey (§4-S2): overlay crossfades in. */}
      <div
        data-s2-night
        aria-hidden
        className="absolute inset-0 z-0 opacity-0 bg-gradient-to-b from-[var(--ink)] via-[#0d1126] to-[var(--ink)]"
      />

      {/* The world: 4 parallax strips + billboard text, translated on scrub.
          The div carries the strips' own 8:1 viewBox aspect (4800×600) so SVG
          space == div space and the %-positioned billboard registers exactly. */}
      <div data-s2-viewport aria-hidden className="absolute inset-0 z-0 hidden overflow-hidden [.s2-cinema_&]:block">
        {/* Mobile height keeps the billboard (520/4800 of the strip) narrower
            than the viewport, so the hook line fits at the yank. */}
        <div data-s2-world className="absolute bottom-0 left-0 aspect-[8/1] h-[45svh] md:h-[75svh]">
          <CityWorld className="absolute inset-0 h-full w-full [&_[data-s2-layer='1']]:hidden [&_[data-s2-layer='2']]:hidden md:[&_[data-s2-layer='1']]:block md:[&_[data-s2-layer='2']]:block" />
          <div data-s2-billboard className="absolute flex items-center justify-center p-[0.8%]" style={bb}>
            <p data-s2-hook className="font-comic text-accent text-center text-[clamp(0.9rem,1.6vw,1.6rem)] leading-tight tracking-wide">
              {S2_HOOK_COPY}
            </p>
          </div>
        </div>

        {/* Fx overlay: web lines (DrawSVG) + speed lines, viewport coords. */}
        <svg
          data-s2-fx
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <g data-s2-speed stroke="var(--holo-cyan)" strokeOpacity="0.18" strokeWidth="0.22">
            <line x1="4" y1="18" x2="34" y2="18" />
            <line x1="52" y1="9" x2="86" y2="9" />
            <line x1="12" y1="46" x2="38" y2="46" />
            <line x1="58" y1="38" x2="94" y2="38" />
            <line x1="6" y1="74" x2="30" y2="74" />
            <line x1="64" y1="82" x2="92" y2="82" />
          </g>
          <g
            stroke="#d8d4c8"
            strokeOpacity="0.85"
            strokeWidth="0.18"
            fill="none"
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} data-s2-line={i} d={`M32 ${52 - i * 1.5} Q 55 ${18 - i} 80 ${24 + (i % 2) * 6}`} />
            ))}
          </g>
        </svg>

        {/* The Wanderer mid-swing, pendulum + arc driven by the timeline. */}
        <div data-s2-wanderer className="absolute top-[30%] left-[24vw] h-[30svh] w-auto">
          <Wanderer pose="swing" className="h-full" />
        </div>
      </div>

      <div data-scene-inner className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-8">
        <h2
          id="s2-heading"
          data-s2-heading
          className="font-title text-ink text-3xl tracking-wide uppercase md:text-4xl"
        >
          The Journey
        </h2>
        <ol data-s2-beats className="mt-10 grid gap-6 md:grid-cols-2">
          {S2_BEATS.map((beat, i) => (
            <li key={beat.copy} data-s2-beat className="border-line bg-night/70 rounded-lg border p-6">
              {/* Halftone burst behind the panel — cinema mode only (§3.4). */}
              <span data-s2-burst aria-hidden className="s2-burst" />
              <p aria-hidden className="font-comic text-dusk-magenta text-lg">
                #{i + 1}
              </p>
              <p className="text-ink-muted mt-2 leading-relaxed">
                <Placeholder>{beat.copy}</Placeholder>
              </p>
            </li>
          ))}
        </ol>
        <p
          data-s2-hook-flow
          className="border-accent-dim/40 text-accent mt-10 inline-block rounded border px-6 py-4 text-lg tracking-wide"
        >
          <Placeholder>{S2_HOOK_COPY}</Placeholder>
        </p>
      </div>
    </SceneShell>
  );
}
