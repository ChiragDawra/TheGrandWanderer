import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";

const scene = SCENES[2];

/**
 * §4-S2: beats are data-driven so 5→3 is a config change (triage law §8).
 * All copy is §9 placeholder until Chirag supplies facts.
 */
const BEATS = [
  "Beat 1 — years/roles fact. From §9.",
  "Beat 2 — AI work fact. From §9.",
  "Beat 3 — what I build for clients. From §9.",
  "Beat 4 — design philosophy. From §9.",
];

/**
 * S2 — Traversal (§4-S2), the centerpiece. Gate A skeleton: the beats and the
 * billboard hook as a readable still. Gate B adds the swing choreography —
 * MotionPath arcs, DrawSVG web lines, slow-mo beats, dusk→night ramp.
 */
export function SceneS2() {
  return (
    <SceneShell scene={scene} className="bg-gradient-to-b from-[var(--dusk-indigo)] via-[var(--dusk-violet)] to-[var(--ink)]">
      <div data-scene-inner className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <h2 id="s2-heading" className="font-title text-ink text-3xl tracking-wide uppercase md:text-4xl">
          The Journey
        </h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {BEATS.map((beat, i) => (
            <li
              key={beat}
              data-s2-beat
              className="border-line bg-night/50 rounded-lg border p-6"
            >
              <p aria-hidden className="font-comic text-dusk-magenta text-lg">
                #{i + 1}
              </p>
              <p className="text-ink-muted mt-2 leading-relaxed">
                <Placeholder>{beat}</Placeholder>
              </p>
            </li>
          ))}
        </ol>
        <p
          data-s2-billboard
          className="border-accent-dim/40 text-accent mt-10 inline-block rounded border px-6 py-4 text-lg tracking-wide"
        >
          <Placeholder>Billboard hook line — the web-grab moment reads this. From §9.</Placeholder>
        </p>
      </div>
    </SceneShell>
  );
}
