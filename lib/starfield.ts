/*
  Deterministic star placement.

  Salvaged from the retired AtmosphereLayer, where these points were
  decorative depth-fog inside the 3D rig. The placement maths is worth
  keeping: it is seeded arithmetic rather than Math.random, so it is
  stable across server and client renders and across re-renders — no
  hydration mismatch, no drifting layout.

  Chapter 07 Observatory reuses it with real meaning: each point is a
  future idea rather than a mote of atmosphere.
*/

export interface StarPoint {
  /** Percentage from the top edge. */
  top: number
  /** Percentage from the left edge. */
  left: number
  /** Render size in px. */
  size: number
  /** 0-1, for opacity or tier weighting. */
  weight: number
}

/**
 * Spreads `count` points across the box with even-looking but fully
 * deterministic scatter. Kept clear of the outer 4-8% so nothing
 * collides with a chapter's edge rules.
 */
export function starfield(count: number): StarPoint[] {
  return Array.from({ length: count }, (_, i) => ({
    top:    8 + ((i * 37 + i * 13) % 84),
    left:   4 + ((i * 53 + i * 7) % 92),
    size:   i % 3 === 0 ? 2 : 1,
    weight: i % 4 === 0 ? 1 : 0.4,
  }))
}
