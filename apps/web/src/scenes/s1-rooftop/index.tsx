import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";

const scene = SCENES[1];

const ROLE_CHIPS = ["SDE", "AI Engineer", "UI/UX-obsessed"];

/**
 * S1 — Rooftop (§4-S1). Gate A skeleton: holographic About panel content as
 * a designed still. Gate B adds the Wanderer perch pose, rooftop parallax
 * planes, and the panel boot-up flicker.
 */
export function SceneS1() {
  return (
    <SceneShell scene={scene} className="bg-gradient-to-b from-[var(--ink)] to-[var(--dusk-indigo)]">
      <div data-scene-inner className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-3 md:px-8">
        {/* Wanderer perch pose lands here in Gate B (left third). */}
        <div aria-hidden className="hidden md:block" />

        <div className="border-holo/30 bg-night/60 rounded-lg border p-6 md:col-span-2 md:p-10">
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
              <li
                key={chip}
                className="border-holo/40 text-holo rounded-full border px-4 py-1.5 text-sm tracking-wide"
              >
                {chip}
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
