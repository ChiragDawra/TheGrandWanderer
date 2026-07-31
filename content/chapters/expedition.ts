import type { PaletteKey } from '@/lib/tokens'

/*
  Chapter 03 — Expedition Map.

  The four projects from the retired BuildSection, re-expressed as
  waypoints on a route rather than cards in a grid.

  `x`/`y` are percentages of the map plane, not layout order — this
  chapter positions by coordinate, which is what makes its composition
  structurally different from every other chapter. They are authored
  values, chosen so the route reads as a legible path across the plane.

  Each waypoint's card hangs down-right from its marker, so x has to
  leave the card room inside the plane — 78 is the last position where
  a 220px card still fits before the trailing edge.

  Both sets are authored for card clearance, not just for the shape of
  the route — a waypoint is a 220px card, not a point, and two of them
  in the same place is the bug this chapter used to have.

  The desktop set zig-zags — 30, 58, 30, 58 — but stays inside the
  middle band of the plane. The route needs to read as a survey across
  terrain rather than a ruled diagonal, and alternating is what does
  that; what it must not do is touch the extremes, because a waypoint
  at y=8 or y=84 reads as pinned to an edge rather than plotted on a
  chart.

  What makes the zig-zag safe is the horizontal step, not the
  vertical one. Every card hangs down-right off its marker, so two
  cards collide only if their x values are closer than a card is
  wide. The steps are a uniform 24%, which on a ~1290px plane is
  ~310px against a 220px card — so the y values are free to alternate
  however the composition wants, and nothing can overlap. An earlier
  version had them at 28% apart and 4% down and they collided
  head-on; the fix was the spacing, never the flattening.

  Two sets, because the constraint is not the same on a phone. At
  390px the plane is only ~342px wide and a card is most of it, so no
  horizontal arrangement clears — there, and only there, separation
  has to come from the vertical axis. The narrow set keeps the same
  alternating read with a much smaller amplitude (8/24) and does the
  real work with ~26% vertical steps.

  Accents are palette keys. The originals carried raw hex including
  the now-cut neon and the muted green folded into navy.
*/

export interface Waypoint {
  num: string
  name: string
  sub: string
  desc: string
  stack: readonly string[]
  tag: string
  lat: string
  lon: string
  accent: PaletteKey
  /** Position on the map plane, in percent. */
  x: number
  y: number
  /** Same plane, narrow screens — spread down rather than across. */
  xNarrow: number
  yNarrow: number
}

export const WAYPOINTS: Waypoint[] = [
  {
    num:   '01',
    name:  'Brain Bug',
    sub:   'AI Coding Mistake Predictor',
    desc:  'Real-time AST diffing against the active buffer, served through a typed FastAPI layer — flags mistakes before they run.',
    stack: ['Python', 'TensorFlow', 'FastAPI', 'VS Code API'],
    tag:   'AI · DEV TOOLS',
    lat:   '28.6° N',
    lon:   '77.2° E',
    accent: 'brass-400',
    x:  6, y: 30,
    xNarrow:  8, yNarrow:  6,
  },
  {
    num:   '02',
    name:  'Sentinel Ops',
    sub:   'Anti-UAV Drone Monitor',
    desc:  'YOLOv8 inference pipeline tuned to 96% mAP50, streaming detections to a React dashboard in real time.',
    stack: ['YOLOv8', 'Python', 'OpenCV', 'React'],
    tag:   'CV · DEFENSE',
    lat:   '19.1° N',
    lon:   '72.9° E',
    accent: 'navy-400',
    x: 30, y: 58,
    xNarrow: 24, yNarrow: 32,
  },
  {
    num:   '03',
    name:  'Scholar Sync',
    sub:   'Smart Study Platform',
    desc:  'Adaptive quiz generation via OpenAI, backed by a normalized Postgres schema tracking per-user mastery curves.',
    stack: ['Next.js', 'OpenAI', 'PostgreSQL', 'Node.js'],
    tag:   'EDTECH · AI',
    lat:   '26.9° N',
    lon:   '75.8° E',
    accent: 'brass-500',
    x: 54, y: 30,
    xNarrow:  8, yNarrow: 58,
  },
  {
    num:   '04',
    name:  'Caffeine Tracker',
    sub:   'iOS Health App',
    desc:  'Native SwiftUI + HealthKit integration — intake/sleep correlation computed entirely on-device, no server round-trip.',
    stack: ['Swift', 'SwiftUI', 'HealthKit', 'CoreData'],
    tag:   'IOS · HEALTH',
    lat:   '15.3° N',
    lon:   '74.1° E',
    accent: 'brass-300',
    x: 78, y: 58,
    xNarrow: 24, yNarrow: 84,
  },
]

/**
 * The route, as an SVG path through the waypoints in order.
 * Derived from whichever coordinate set is in play, so the line always
 * connects the markers actually on screen.
 */
export function routePath(narrow = false): string {
  return WAYPOINTS
    .map((w, i) => {
      const x = narrow ? w.xNarrow : w.x
      const y = narrow ? w.yNarrow : w.y
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`
    })
    .join(' ')
}
