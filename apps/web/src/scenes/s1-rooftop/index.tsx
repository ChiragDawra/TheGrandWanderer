import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";
import Skyline from "../s0-title/skyline";
import Rooftop from "./rooftop";
import { Wanderer } from "../wanderer";

const scene = SCENES[1];

const ROLE_CHIPS = ["SDE", "AI Engineer", "UI/UX-obsessed"];

/**
 * S1 — Rooftop (§4-S1). Dusk rooftop overlooking the city: Wanderer perched
 * left third with his back to camera, holographic About panel right
 * two-thirds. Parallax on scrub: sky slowest, skyline mid, rooftop fast.
 * Reduced-motion still: everything visible, panel stable, no tilt.
 */
export function SceneS1() {
  return (
    <SceneShell scene={scene} className="bg-night">
      {/* Plane 1+2: dusk sky + city (the S0 skyline cameos as the distance). */}
      <div data-s1-sky aria-hidden className="absolute inset-0">
        <Skyline className="h-full w-full" />
      </div>
      {/* Plane 3: rooftop foreground. */}
      <div data-s1-roof aria-hidden className="absolute inset-x-0 bottom-0 h-[26svh]">
        <Rooftop className="h-full w-full" />
      </div>

      <div
        data-scene-inner
        className="relative z-10 mx-auto grid w-full max-w-6xl items-end gap-10 px-6 pb-[18svh] md:grid-cols-3 md:items-center md:px-8 md:pb-0"
      >
        {/* The Wanderer, perch pose, back to camera (rig mounts here). */}
        <div
          data-s1-wanderer
          aria-hidden
          className="pointer-events-none hidden h-[42svh] self-end md:-mb-[22svh] md:block"
        >
          <Wanderer pose="perch" className="h-full" />
        </div>

        {/* Holographic About panel — boots on enter (flicker → stable). */}
        <div
          data-s1-panel
          className="holo-panel border-holo/40 bg-night/70 relative rounded-lg border p-6 md:col-span-2 md:p-10"
        >
          <h2
            id="s1-heading"
            className="font-title text-holo text-3xl tracking-wide uppercase md:text-4xl"
          >
            About
          </h2>
          <p className="text-ink-muted mt-6 max-w-2xl leading-relaxed">
            <Placeholder>
              About-me paragraph — who I am, what I build, why it works. From §9.
            </Placeholder>
          </p>
          <ul className="mt-8 flex flex-wrap gap-3" aria-label="Roles">
            {ROLE_CHIPS.map((chip) => (
              <li key={chip}>
                <span
                  data-s1-chip
                  className="border-holo/40 text-holo hover:border-holo hover:text-ink inline-block rounded-full border px-4 py-1.5 text-sm tracking-wide transition-colors duration-300"
                >
                  {chip}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-ink-muted mt-8 text-sm tracking-wide">
            <Placeholder>Stack strip — the honest daily tools, one line. From §9.</Placeholder>
          </p>
        </div>
      </div>
    </SceneShell>
  );
}
