import type { ReactNode } from "react";
import type { SceneConfig } from "./scene-config";

/**
 * Shared scene wrapper. The server markup IS the reduced-motion "Graphic
 * Novel" mode (§7.4): a designed full-viewport still with every word of
 * content as real DOM text, stacked in normal document flow. Motion mode
 * pins this same section and scrubs its timeline — nothing is ever hidden
 * from the accessibility tree either way.
 */
export function SceneShell({
  scene,
  children,
  className = "",
}: {
  scene: SceneConfig;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${scene.id}-heading`;
  return (
    <section
      id={scene.anchor}
      data-scene={scene.id}
      aria-labelledby={headingId}
      className={`relative flex min-h-svh scroll-mt-0 flex-col justify-center overflow-hidden ${className}`}
    >
      {/* Comic scene chip — Bangers, sparse (§3.3). Decorative; the real
          heading for AT lives inside each scene's content. */}
      <p
        aria-hidden
        className="font-comic text-ink-muted/70 absolute top-6 left-6 z-10 text-sm tracking-widest md:top-8 md:left-8"
      >
        {scene.id.toUpperCase()} · {scene.label.toUpperCase()}
      </p>
      {children}
    </section>
  );
}
