import type { SceneBuilder } from "./types";

/**
 * Gate A placeholder choreography for scenes whose real timelines land in
 * Gates B–D: a calm scrubbed rise of the scene's content as it pins.
 * opacity (not autoAlpha) — §7.4 rule 3. Transforms + opacity only (§3.4).
 */
export const skeletonIntro: SceneBuilder = ({ section, tl }) => {
  const inner = section.querySelector("[data-scene-inner]");
  if (!inner) return;
  tl.from(inner, { y: 48, opacity: 0, duration: 0.18, ease: "power1.out" }, 0);
};
