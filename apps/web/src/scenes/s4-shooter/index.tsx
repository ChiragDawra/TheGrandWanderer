import { Placeholder } from "@/components/placeholder";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";

const scene = SCENES[4];

/**
 * §4-S4 honesty rule: only real numbers Chirag supplies. The one number we
 * can already state is the 4 public side projects (src/data/projects.ts).
 */
const STATS: { value: string; label: string; placeholder: boolean }[] = [
  { value: "[N]", label: "sites shipped — from §9", placeholder: true },
  { value: "[N]", label: "years building — from §9", placeholder: true },
  { value: "4", label: "open-source / side projects", placeholder: false },
  { value: "[N]", label: "clients / inquiries — from §9", placeholder: true },
];

/**
 * S4 — Web-shooter HUD (§4-S4). Gate A skeleton: stat blocks as a readable
 * still. Gate C adds the first-person forearm art and cartridge gauges
 * (dataviz-skill styling, count-up on scrub).
 */
export function SceneS4() {
  return (
    <SceneShell scene={scene} className="bg-gradient-to-b from-[var(--ink)] to-[var(--dusk-indigo)]">
      <div data-scene-inner className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <h2 id="s4-heading" className="font-title text-ink text-3xl tracking-wide uppercase md:text-4xl">
          The Numbers
        </h2>
        <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} data-s4-gauge className="border-line bg-night/50 rounded-lg border p-6">
              <dt className="text-ink-muted order-last mt-2 text-sm leading-snug">
                {stat.placeholder ? <Placeholder>{stat.label}</Placeholder> : stat.label}
              </dt>
              <dd className="font-title text-accent text-5xl">
                {stat.placeholder ? <Placeholder>{stat.value}</Placeholder> : stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </SceneShell>
  );
}
