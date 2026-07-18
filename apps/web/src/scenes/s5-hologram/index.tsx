import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";

const scene = SCENES[5];

/** §4-S5 niches — placeholder list until §9 content lands. */
const NICHES = [
  "SaaS landings — one-liner from §9",
  "E-commerce — one-liner from §9",
  "Dashboards — one-liner from §9",
  "AI-powered apps — one-liner from §9",
  "Portfolios — one-liner from §9",
];

/**
 * S5 — Hologram: the niches (§4-S5). Gate A skeleton: niche cards as a
 * readable still (no content is ever click-gated — §4-S5 auto-open rule).
 * Gate C adds the wrist button, hologram cone, flicker, and fan-out arc.
 */
export function SceneS5() {
  return (
    <SceneShell scene={scene} className="bg-night">
      <div data-scene-inner className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <h2 id="s5-heading" className="font-title text-holo text-3xl tracking-wide uppercase md:text-4xl">
          What I Build
        </h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NICHES.map((niche) => (
            <li
              key={niche}
              data-s5-card
              className="border-holo/30 bg-night/60 text-ink-muted rounded-lg border p-5 leading-relaxed"
            >
              <Placeholder>{niche}</Placeholder>
            </li>
          ))}
        </ul>
      </div>
    </SceneShell>
  );
}
