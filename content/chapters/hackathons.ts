import type { PaletteKey } from '@/lib/tokens'

/*
  Chapter 06 — Hackathons.

  A bound log of events in order, which is why this chapter carries the
  page-turn the journal used to have: a hackathon record is genuinely
  sequential, so turning a page to reach the next one means something.

  Each entry is one spread. `pending` marks an event that happened but
  whose details are not filed yet — the spread renders as an unfilled
  page rather than being dropped, because a gap in a log is information
  and quietly omitting it is not. Fill in the fields and remove the
  flag; nothing else has to change.
*/

export interface Hackathon {
  num: string
  /** Event name. */
  name: string
  /** Where it was held. */
  host: string
  region: string
  year: string
  /** How long the clock ran. */
  duration: string
  /** What was built, in the author's voice. */
  note: string
  /** What it was built with. */
  stack: readonly string[]
  tag: string
  /** How it finished. Empty on a pending entry. */
  result: string
  accent: PaletteKey
  /** True renders the spread as filed-but-blank. */
  pending?: boolean
}

export const HACKATHONS: Hackathon[] = [
  {
    num: '01',
    name: 'Verdict',
    host: 'Chitkara University',
    region: 'Rajpura, Punjab',
    year: '2025',
    duration: '36 HOURS',
    note: 'Built under a running clock with a team that had never worked together before — most of the first night went on agreeing what the thing actually was.',
    stack: ['Next.js', 'Python', 'PostgreSQL'],
    tag: 'BUILD SPRINT',
    result: 'Shipped and demoed',
    accent: 'brass-400',
  },
  {
    num: '02',
    name: 'SatHack',
    host: 'Thapar Institute',
    region: 'Patiala, Punjab',
    year: '2025',
    duration: '24 HOURS',
    note: 'Satellite data on one side, a deadline on the other. The build that taught me to cut scope early rather than at hour twenty.',
    stack: ['Python', 'FastAPI', 'React'],
    tag: 'SPACE DATA',
    result: 'Shipped and demoed',
    accent: 'brass-500',
  },
  {
    /*
      Second Thapar event. Name pending — see the file header; fill the
      fields in and drop `pending`.
    */
    num: '03',
    name: 'To be filed',
    host: 'Thapar Institute',
    region: 'Patiala, Punjab',
    year: '2025',
    duration: '—',
    note: '',
    stack: [],
    tag: 'AWAITING ENTRY',
    result: '',
    accent: 'navy-400',
    pending: true,
  },
]
