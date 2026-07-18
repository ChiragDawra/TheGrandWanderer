import Link from "next/link";
import { ScreenshotSlot } from "@/components/screenshot-slot";
import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";
import { projects } from "@/data/projects";

const scene = SCENES[3];

/**
 * S3 — The Wanted Board (§4-S3). Gate A skeleton: every project reachable as
 * a real link with its ScreenshotSlot mugshot (never fabricate captures).
 * Gate C dresses these as full WANTED posters (Rye/Special Elite, paper,
 * pins, corkboard, flashlight focus ring).
 */
export function SceneS3() {
  return (
    <SceneShell scene={scene} className="bg-night">
      <div data-scene-inner className="mx-auto w-full max-w-6xl px-6 md:px-8">
        <h2 id="s3-heading" className="font-title text-ink text-3xl tracking-wide uppercase md:text-4xl">
          Wanted
        </h2>
        <p className="text-ink-muted mt-3 text-sm tracking-[0.2em] uppercase">
          Selected work — case studies
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/work/${project.slug}`}
                data-track-slug={project.slug}
                className="group border-line bg-paper/5 hover:border-accent-dim block rounded-lg border p-4 transition-colors duration-300"
              >
                <ScreenshotSlot title={project.title} note="Capture from §5" />
                <h3 className="font-poster text-ink mt-4 text-xl">{project.title}</h3>
                <p className="text-ink-muted font-typewriter mt-1 text-xs tracking-wide uppercase">
                  {project.category} · {project.year}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SceneShell>
  );
}
