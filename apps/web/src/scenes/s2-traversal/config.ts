/**
 * S2 traversal data (§4-S2). Beats are data-driven: cutting 4→3 under the
 * triage law (§8) means deleting an entry here, never rebuilding. `at` is
 * world progress 0..1 where the slow-mo beat begins.
 */
export const S2_BEATS = [
  { at: 0.16, copy: "Beat 1 — years/roles fact. From §9." },
  { at: 0.38, copy: "Beat 2 — AI work fact. From §9." },
  { at: 0.74, copy: "Beat 3 — what I build for clients. From §9." },
  { at: 0.88, copy: "Beat 4 — design philosophy. From §9." },
] as const;

/* The web-grab moment has no config knob: its world progress is computed in
   timeline.ts from geometry, so the billboard is centered at the yank on
   every viewport. */

export const S2_HOOK_COPY = "Billboard hook line — the web-grab moment reads this. From §9.";
