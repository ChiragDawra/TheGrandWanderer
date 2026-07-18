import { notFound } from "next/navigation";
import { Wanderer, WANDERER_POSES } from "@/scenes/wanderer";
import WandererRig from "@/scenes/wanderer/rig";

/**
 * Dev-only pose sheet for the Wanderer rig (§3.1 QA loop): every pose beside
 * the neutral rig, amber baseline under each for ground-contact judgement.
 * Never ships — 404 outside development.
 */
export default function WandererPoseSheet() {
  if (process.env.NODE_ENV !== "development") notFound();

  return (
    <main className="bg-dusk-indigo min-h-screen p-10">
      <h1 className="font-title text-ink text-2xl tracking-wide uppercase">
        Wanderer pose sheet
      </h1>
      <div className="mt-10 flex flex-wrap items-end gap-x-14 gap-y-16">
        <figure className="flex flex-col items-center gap-3">
          <div className="border-accent/60 border-b-2 pb-0">
            <div data-wanderer className="h-[52vh]">
              <WandererRig className="h-full w-auto overflow-visible" />
            </div>
          </div>
          <figcaption className="font-typewriter text-ink-muted text-sm">neutral</figcaption>
        </figure>
        {WANDERER_POSES.map((pose) => (
          <figure key={pose} className="flex flex-col items-center gap-3">
            <div className="border-accent/60 border-b-2 pb-0">
              <Wanderer pose={pose} className="h-[52vh]" />
            </div>
            <figcaption className="font-typewriter text-ink-muted text-sm">{pose}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
