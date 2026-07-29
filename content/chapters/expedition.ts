import type { PaletteKey } from '@/lib/tokens'

/*
  Chapter 03 — Expedition Map.

  The four projects from the retired BuildSection, re-expressed as
  waypoints on a route rather than cards in a grid.

  `x`/`y` are percentages of the map plane, not layout order — this
  chapter positions by coordinate, which is what makes its composition
  structurally different from every other chapter. They are authored
  values, chosen so the route reads as a legible path across the plane.

  Each waypoint's card hangs down-right from its marker, so x is kept
  below ~70 to leave the card room inside the plane. Pushing a point
  further right overflows it off the edge.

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
    x: 18, y: 26,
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
    x: 42, y: 58,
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
    x: 58, y: 26,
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
    x: 70, y: 62,
  },
]

/** The dashed route, as an SVG path through the waypoints in order. */
export const ROUTE_PATH = WAYPOINTS
  .map((w, i) => `${i === 0 ? 'M' : 'L'} ${w.x} ${w.y}`)
  .join(' ')
