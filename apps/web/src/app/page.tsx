import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MovieChoreography } from "@/scenes/movie-choreography";
import { SceneS0 } from "@/scenes/s0-title";
import { SceneS1 } from "@/scenes/s1-rooftop";
import { SceneS2 } from "@/scenes/s2-traversal";
import { SceneS3 } from "@/scenes/s3-wanted";
import { SceneS4 } from "@/scenes/s4-shooter";
import { SceneS5 } from "@/scenes/s5-hologram";
import { SceneS6 } from "@/scenes/s6-signal";

/**
 * / is the film (WANDERER_CINEMATIC_PLAN §4): seven scenes in document
 * order. The movie is decoration over a readable document — every scene is
 * semantic DOM (h1→h2, real links, real form), SSG, and reads top-to-bottom
 * as the Graphic Novel under reduced motion. Header/footer stay until the
 * HUD + credits land (Gate D).
 */
export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="bg-accent sr-only left-4 top-4 z-[60] rounded-full px-4 py-2 text-sm font-semibold text-[#0B0F1A] focus:not-sr-only focus:fixed"
      >
        Skip to content
      </a>
      <SiteHeader />
      <MovieChoreography />

      {/* Letterbox bars (§3.4): transform-only, parked off-screen; S0's
          timeline slides them in. display:none under reduced motion. */}
      <div
        data-letterbox
        data-letterbox-top
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[5svh] -translate-y-full bg-black"
      />
      <div
        data-letterbox
        data-letterbox-bottom
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-[5svh] translate-y-full bg-black"
      />

      <main id="content">
        <SceneS0 />
        <SceneS1 />
        <SceneS2 />
        <SceneS3 />
        <SceneS4 />
        <SceneS5 />
        <SceneS6 />
      </main>
      <SiteFooter />
    </>
  );
}
