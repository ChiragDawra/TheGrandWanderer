/**
 * Contract between the master choreography and each scene (§5): the master
 * owns pinning, scrub, and scroll budgets; a scene's buildTimeline only adds
 * tweens to the timeline it is handed. Effects law (§3.4): transforms +
 * opacity only — no filter, no backdrop-filter, no animated box-shadow,
 * nothing layout-affecting.
 */
export type SceneBuildCtx = {
  /** The pinned <section data-scene> element. */
  section: HTMLElement;
  /** Scrubbed timeline spanning the scene's scroll budget. */
  tl: gsap.core.Timeline;
  /** Motion-mobile media condition — lighter staging (§5). */
  isMobile: boolean;
};

/** May return a cleanup (e.g. SplitText revert) — run on matchMedia revert. */
export type SceneBuilder = (ctx: SceneBuildCtx) => void | (() => void);
