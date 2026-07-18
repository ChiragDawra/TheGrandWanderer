import { SceneShell } from "../scene-shell";
import { SCENES } from "../scene-config";
import { Wanderer } from "../wanderer";
import { WantedBoard } from "./board";

const scene = SCENES[3];

/**
 * S3 — The Wanted Board (§4-S3). Default (no JS / reduced motion): a readable
 * board of poster links — every project reachable, nothing hidden. Motion
 * mode (`.s3-cinema` via buildS3) adds the film: hard comic wipe in, the
 * Wanderer lands on the street corner (dust puff) and walks off-frame, then
 * the camera pushes into the corkboard as the posters pin up one by one.
 * Poster click opens the game-style case-file preview (board.tsx).
 */
export function SceneS3() {
  return (
    <SceneShell scene={scene} className="bg-night">
      {/* Street corner: lamplight pool over a sheriff-office wall (§4-S3). */}
      <div
        data-s3-street
        aria-hidden
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 46% 38% at 30% 0%, color-mix(in srgb, var(--accent-amber) 14%, transparent) 0%, transparent 70%), " +
            "linear-gradient(to bottom, var(--ink) 0%, color-mix(in srgb, var(--paper-ink) 26%, var(--ink)) 58%, var(--ink) 100%)",
        }}
      />

      {/* The Wanderer sticks the landing, then walks off — cinema only. */}
      <div
        data-s3-wanderer
        aria-hidden
        className="absolute bottom-[8svh] left-[18vw] z-[5] hidden h-[26svh] [.s3-cinema_&]:block"
      >
        <Wanderer pose="land" className="h-full" />
        <span data-s3-dust className="s3-dust" />
      </div>

      <div data-scene-inner className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-8">
        <h2
          id="s3-heading"
          data-s3-heading
          className="font-title text-ink text-3xl tracking-wide uppercase md:text-4xl"
        >
          Wanted
        </h2>
        <p data-s3-subline className="text-ink-muted mt-3 text-sm tracking-[0.2em] uppercase">
          Selected work — case studies
        </p>
        <WantedBoard />
      </div>

      {/* Hard comic-panel wipe into the scene — cinema only (§4-S3). */}
      <div
        data-s3-wipe
        aria-hidden
        className="bg-night absolute inset-0 z-40 hidden w-[130%] [.s3-cinema_&]:block"
      />
    </SceneShell>
  );
}
