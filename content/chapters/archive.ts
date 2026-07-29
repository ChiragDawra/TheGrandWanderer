import type { PaletteKey } from '@/lib/tokens'

/*
  Chapter 05 — Archive.

  The four projects from the retired BuildSection, filed as drawers in
  a cabinet rather than laid out as a card grid.

  ShowcaseSection's Sentinel Ops case study is not a separate chapter
  any more — it is what is *inside* the Sentinel Ops drawer. That is
  the whole point of the archive metaphor: the detail lives in the
  file, and you pull the file to read it.
*/

export interface CaseStudy {
  headline: string
  summary: string
  findings: readonly string[]
  metric: { value: string; label: string }
}

export interface Drawer {
  num: string
  name: string
  sub: string
  /** Shown on the closed drawer front. */
  tag: string
  /** Shown when the drawer is pulled open. */
  desc: string
  depth: string
  stack: readonly string[]
  accession: string
  accent: PaletteKey
  caseStudy?: CaseStudy
}

export const DRAWERS: Drawer[] = [
  {
    num: '01',
    name: 'Brain Bug',
    sub: 'AI Coding Mistake Predictor',
    tag: 'AI · DEV TOOLS',
    desc: 'Analyses your code context in real time and flags the logical error you are about to make — before you make it.',
    depth: 'Real-time AST diffing against the active buffer, served through a typed FastAPI layer.',
    stack: ['Python', 'TensorFlow', 'FastAPI', 'VS Code API'],
    accession: 'GW·A·001',
    accent: 'brass-400',
  },
  {
    num: '02',
    name: 'Sentinel Ops',
    sub: 'Anti-UAV Drone Monitor',
    tag: 'CV · DEFENSE',
    desc: 'Real-time drone detection and classification using computer vision, streaming to a live operator dashboard.',
    depth: 'YOLOv8 inference pipeline tuned to 96% mAP50, streaming detections to a React dashboard in real time.',
    stack: ['YOLOv8', 'Python', 'OpenCV', 'React'],
    accession: 'GW·A·002',
    accent: 'navy-400',
    caseStudy: {
      headline: 'Detection at speed.',
      summary:
        'Sentinel Ops is a real-time anti-UAV detection system — a YOLOv8 pipeline classifying airborne objects and streaming results to a live dashboard.',
      findings: [
        '96% accuracy on the mAP50 benchmark',
        'YOLOv8 + OpenCV inference pipeline',
        'Live detection feed over WebSockets',
        'React dashboard, sub-second latency',
      ],
      metric: { value: '96%', label: 'mAP50' },
    },
  },
  {
    num: '03',
    name: 'Scholar Sync',
    sub: 'Smart Study Platform',
    tag: 'EDTECH · AI',
    desc: 'Daily interactive study companion — tracks goals, generates adaptive quizzes, maps your learning curve.',
    depth: 'Adaptive quiz generation via OpenAI, backed by a normalized Postgres schema tracking per-user mastery curves.',
    stack: ['Next.js', 'OpenAI', 'PostgreSQL', 'Node.js'],
    accession: 'GW·A·003',
    accent: 'brass-500',
  },
  {
    num: '04',
    name: 'Caffeine Tracker',
    sub: 'iOS Health App',
    tag: 'IOS · HEALTH',
    desc: 'Tracks daily caffeine intake, sets smart personal limits, and visualises your sleep–caffeine correlation.',
    depth: 'Native SwiftUI + HealthKit integration — intake/sleep correlation computed entirely on-device, no server round-trip.',
    stack: ['Swift', 'SwiftUI', 'HealthKit', 'CoreData'],
    accession: 'GW·A·004',
    accent: 'brass-300',
  },
]
