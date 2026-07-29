import type { PaletteKey } from '@/lib/tokens'

/*
  Chapter 04 — Workshop.

  The six domains from the retired MasterySection, re-expressed as
  instruments laid out on a bench rather than tiles in a bento grid.

  `glyph` selects a line-art form drawn on the blueprint sheet; `x`/`y`
  place it on the sheet in percent, and `callout` is which side the
  leader line runs to. Positions are authored so the tools sit like
  objects arranged on a surface — overlapping the grid, not snapped
  to it.

  Accents are palette keys. The originals carried raw hex including
  the now-cut neon, a muted green, and an off-token blue.
*/

export type Glyph = 'lens' | 'stack' | 'frame' | 'lock' | 'device' | 'valve'

export interface Tool {
  num: string
  name: string
  desc: string
  glyph: Glyph
  accent: PaletteKey
  /** Position on the sheet, in percent. */
  x: number
  y: number
  /** Which side the callout label sits on. */
  side: 'left' | 'right'
  stat?: string
  statLabel?: string
}

export const TOOLS: Tool[] = [
  {
    num: '01',
    name: 'AI / ML',
    desc: 'Computer vision and LLM-backed systems shipped, not just studied — Sentinel Ops’ 96% mAP50 detector, Scholar Sync’s adaptive quiz engine.',
    glyph: 'lens',
    accent: 'brass-500',
    x: 26, y: 22, side: 'right',
    stat: '96%',
    statLabel: 'mAP50 · Sentinel Ops',
  },
  {
    num: '02',
    name: 'Backend & APIs',
    desc: 'Typed, end-to-end services — FastAPI, Node, and Next.js API routes powering everything from real-time inference to CRUD at scale.',
    glyph: 'stack',
    accent: 'brass-400',
    x: 68, y: 18, side: 'left',
  },
  {
    num: '03',
    name: 'Frontend Engineering',
    desc: 'Component-driven interfaces with intentional motion — the render pipeline behind this exact page.',
    glyph: 'frame',
    accent: 'brass-300',
    x: 18, y: 62, side: 'right',
  },
  {
    num: '04',
    name: 'Security-Minded',
    desc: 'Typed boundaries, validated inputs, least-privilege API design by default — practice, not a buzzword on a résumé.',
    glyph: 'lock',
    accent: 'brass-500',
    x: 47, y: 44, side: 'right',
  },
  {
    num: '05',
    name: 'Mobile',
    desc: 'Native iOS with SwiftUI + HealthKit — Caffeine Tracker runs its correlation logic entirely on-device.',
    glyph: 'device',
    accent: 'navy-400',
    x: 74, y: 58, side: 'left',
  },
  {
    num: '06',
    name: 'Infra & Deploy',
    desc: 'CI-friendly Next.js apps, Postgres, and Vercel — shipped solo, end to end, no hand-off required.',
    glyph: 'valve',
    accent: 'brass-700',
    x: 40, y: 80, side: 'right',
  },
]

/** Title block, bottom-right of the sheet, as on a real drawing. */
export const TITLE_BLOCK = {
  sheet: '04',
  title: 'THE WORKSHOP',
  scale: '1:1',
  drawnBy: 'C. DAWRA',
  revision: 'REV. C',
} as const
