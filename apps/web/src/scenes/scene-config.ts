/**
 * The film's master data (WANDERER_CINEMATIC_PLAN §4): scene order, anchors,
 * and scroll budgets. Total ≈ 1,650vh desktop; mobile multiplies by
 * MOBILE_SCROLL_FACTOR (§5 — same narrative, ~60% scroll). Changing a scene's
 * length is a config edit here, never a rebuild.
 */
export type SceneId = "s0" | "s1" | "s2" | "s3" | "s4" | "s5" | "s6";

export type SceneConfig = {
  id: SceneId;
  /** URL hash target (kept identical to v1 section ids where one existed). */
  anchor: string;
  /** Scene label for HUD dots (Gate D) and a11y names. */
  label: string;
  /** Pinned scroll distance, desktop, in vh. */
  scrollVh: number;
};

export const MOBILE_SCROLL_FACTOR = 0.6;

export const SCENES: SceneConfig[] = [
  { id: "s0", anchor: "opening", label: "Title", scrollVh: 150 },
  { id: "s1", anchor: "about", label: "Rooftop", scrollVh: 200 },
  { id: "s2", anchor: "journey", label: "Traversal", scrollVh: 500 },
  { id: "s3", anchor: "work", label: "Wanted Board", scrollVh: 250 },
  { id: "s4", anchor: "stats", label: "Web-Shooter", scrollVh: 200 },
  { id: "s5", anchor: "services", label: "Hologram", scrollVh: 200 },
  { id: "s6", anchor: "contact", label: "The Signal", scrollVh: 150 },
];
