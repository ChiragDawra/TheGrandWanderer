'use client'
import { useMemo } from 'react'

/*
  The great wave off Kanagawa, in the site's own hand.

  ── Why this is generated rather than drawn ──────────────────
  The first version was three hand-authored swell paths, and it read
  as abstract ribbons — not as water, and certainly not as Hokusai.
  What makes the print recognisable is not the big silhouette, it is
  the foam: the lip breaks into talons, and every talon breaks into
  smaller talons of the same shape. That self-similarity is the
  signature, and it is not something three curves can fake.

  So the lip is a pair of beziers traced along the wave body's own top
  edge, and the claws are placed by evaluating those curves — position
  and tangent at each step. Each claw sprouts three children at its
  tip at reduced scale and splayed angles, which sprout their own.
  Three levels reads as fractal without turning into lace.

  Because the foam derives from the curve, reshaping the wave is four
  control points and the foam follows correctly.

  ── Two things that took several passes ─────────────────────
  · Claw rotation carries no +90 term. A claw's own axis is -y, so
    after rotate(θ) it points along (sin θ, −cos θ) — setting θ to the
    tangent angle already aims it down the outward normal. Adding 90
    laid every talon flat along the crest instead of standing it off.

  · The foam is only on the hook. Spreading it evenly along the crest
    gave the back edge a row of little stalks that read as a plant.
    Water aerates where it breaks, and nowhere else.

  ── The tide ─────────────────────────────────────────────────
  Layers translate left to right at different rates off scroll
  progress — the far swell barely moves, the crest travels furthest.
  The claws extend as the wave arrives and the spray fades up behind
  them, so the wave is breaking as it crosses rather than sliding past
  already broken.

  Under reduced motion it renders mid-break and still.
*/

/* ── Curve maths ─────────────────────────────────────────────── */

type Pt = { x: number; y: number }
type Seg = [Pt, Pt, Pt, Pt]

/*
  Every generated number is rounded before it reaches an attribute.

  Node and V8-in-the-browser do not agree on the last bit of a long
  trig chain — the server rendered a claw at y=3.0655236966844903 and
  the client computed 3.0655236966844868 for the same claw. React
  compares those as strings, so it is a hydration mismatch, and the
  recovery is a full client re-render of the tree. That silently cost
  the arrival headline its entry animation: framer had already played
  `initial → animate` against the discarded tree, and the replacement
  mounted with the clip still closed. A decoration desynchronising the
  chapter above it is the kind of bug that takes a long time to trace,
  so the numbers are pinned here rather than trusted to match.
*/
const r = (n: number) => Math.round(n * 1000) / 1000

const cubic = ([a, b, c, d]: Seg, t: number): Pt => {
  const u = 1 - t
  return {
    x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
    y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
  }
}

/** Tangent angle in degrees at t. */
const cubicAngle = ([a, b, c, d]: Seg, t: number): number => {
  const u = 1 - t
  const dx = 3 * u * u * (b.x - a.x) + 6 * u * t * (c.x - b.x) + 3 * t * t * (d.x - c.x)
  const dy = 3 * u * u * (b.y - a.y) + 6 * u * t * (c.y - b.y) + 3 * t * t * (d.y - c.y)
  return (Math.atan2(dy, dx) * 180) / Math.PI
}

/*
  The lip, traced along the body's own top edge: the back rising to
  the peak, then the hook curling right. Only the hook grows foam.
*/
const LIP: Seg[] = [
  [{ x: 290, y: 300 }, { x: 380, y: 256 }, { x: 450, y: 150 }, { x: 560, y: 84 }],
  [{ x: 560, y:  84 }, { x: 670, y:  18 }, { x: 830, y:  40 }, { x: 896, y: 128 }],
]

/** A talon: wide at the root, tapering to a tip that hooks over. */
const CLAW =
  'M0 0 C -8 -13, -9 -29, -3 -42 C 1 -51, 10 -56, 17 -53 ' +
  'C 10 -47, 6 -38, 6 -28 C 6 -17, 4 -7, 0 0 Z'

interface Claw {
  x: number
  y: number
  angle: number
  scale: number
  depth: number
}

function buildClaws(maxDepth: number): Claw[] {
  const out: Claw[] = []

  const tipOf = (p: Claw): Pt => {
    const r = (p.angle * Math.PI) / 180
    const d = 48 * p.scale
    return { x: p.x + Math.sin(r) * d, y: p.y - Math.cos(r) * d }
  }

  const sprout = (p: Claw, depth: number) => {
    if (depth > maxDepth) return
    const t = tipOf(p)
    // Three children, splayed tightly. Two at a wide angle read as a
    // forked twig; three at a narrow one read as a clump of foam.
    for (const splay of [-19, 2, 21]) {
      const child: Claw = {
        x: r(t.x),
        y: r(t.y),
        angle: r(p.angle + splay),
        scale: r(p.scale * 0.6),
        depth,
      }
      out.push(child)
      sprout(child, depth + 1)
    }
  }

  const seg = LIP[1]
  const ROOTS = 12
  for (let i = 0; i < ROOTS; i++) {
    const t = (i + 0.5) / ROOTS
    const p = cubic(seg, t)
    const root: Claw = {
      x: r(p.x),
      y: r(p.y),
      // Foam is thrown forward by the break, not left standing
      // upright — the lean grows as the lip curls over.
      angle: r(cubicAngle(seg, t) + 30 + t * 52),
      scale: r(0.66 + Math.sin(t * Math.PI) * 0.42),
      depth: 0,
    }
    out.push(root)
    sprout(root, 1)
  }
  return out
}

/** Detached droplets thrown off the outermost foam. */
function buildSpray(claws: Claw[]) {
  // Deterministic — a random seed here would be a hydration mismatch.
  let seed = 7
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648
    return seed / 2147483648
  }

  return claws
    .filter((c) => c.depth === 2)
    .flatMap((c) => {
      const rad = (c.angle * Math.PI) / 180
      return Array.from({ length: 2 }, () => ({
        x: r(c.x + Math.sin(rad) * 44 * c.scale + (rand() - 0.5) * 54),
        y: r(c.y - Math.cos(rad) * 44 * c.scale + (rand() - 0.5) * 44),
        radius: r(1.4 + rand() * 3.2),
      }))
    })
}

/*
  The wave body: up the back, over the lip, then spiralling into the
  barrel and back out. Traced to the same control points as LIP so the
  foam sits on the water rather than near it.
*/
const BODY =
  'M-80 560 L-80 372 ' +
  'C 80 360, 200 344, 290 300 ' +
  'C 380 256, 450 150, 560 84 ' +
  'C 670 18, 830 40, 896 128 ' +
  'C 952 202, 916 300, 830 330 ' +
  'C 760 354, 686 322, 664 268 ' +
  'C 716 316, 800 306, 836 254 ' +
  'C 872 200, 836 132, 766 120 ' +
  'C 682 106, 604 176, 552 244 ' +
  'C 500 312, 430 366, 320 384 ' +
  'L 1280 384 L 1280 560 Z'

const SWELL_BACK =
  'M-80 560 L-80 340 C 160 306, 340 336, 520 318 ' +
  'C 720 298, 880 256, 1060 284 C 1140 296, 1200 312, 1280 306 L 1280 560 Z'

const SWELL_FRONT =
  'M-80 560 L-80 392 C 180 364, 320 404, 500 392 ' +
  'C 690 378, 830 340, 1010 360 C 1120 372, 1200 394, 1280 388 L 1280 560 Z'

interface Props {
  /** Drops the foam a recursion level — one less pass on a phone. */
  simplified?: boolean
  className?: string
}

/*
  ── Why there is no motion here ──────────────────────────────
  This used to run a tide: three layers translating left to right off
  scroll progress, the crest lifting, the foam growing as it arrived.
  It came out restless. The chapter already has two things moving on
  the same scroll — the route inking itself and the plane scaling —
  and a third made the whole plate feel unsettled rather than surveyed.

  A woodblock print does not move. The wave is the sea the route is
  plotted across, and it holds still while the survey happens on top
  of it. The `progress` prop is gone rather than ignored, so nothing
  can quietly wire motion back in.
*/
export default function KanagawaWave({ simplified = false, className }: Props) {
  const claws = useMemo(() => buildClaws(simplified ? 1 : 2), [simplified])
  const spray = useMemo(() => (simplified ? [] : buildSpray(claws)), [claws, simplified])

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-1/2 overflow-hidden ${className ?? ''}`}
      aria-hidden
    >
      {/*
        `none`, not `meet` or `slice`. This is a full-bleed background:
        `meet` letterboxes it and leaves the sea floating clear of the
        edges, `slice` crops the foam off the top. The viewBox is
        authored close to the container's own aspect and the artwork is
        compressed 0.8 vertically inside it, so `none` costs a few
        percent of stretch rather than flattening every claw.
      */}
      <svg
        viewBox="-60 -70 1320 420"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <g transform="scale(1, 0.8)">
          {/* ── Far swell ─────────────────────────────────────── */}
          <path d={SWELL_BACK} fill="rgb(var(--c-accent-wash) / 0.30)" />

          {/* ── The great wave ────────────────────────────────── */}
          <g>
            <path
              d={BODY}
              fill="rgb(var(--c-accent-wash) / 0.55)"
              stroke="rgb(var(--c-rule) / 0.55)"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {/* Foam */}
            <g>
              {claws.map((c, i) => (
                <path
                  key={i}
                  d={CLAW}
                  transform={`translate(${c.x} ${c.y}) rotate(${c.angle}) scale(${c.scale})`}
                  fill={
                    c.depth === 0
                      ? 'rgb(var(--c-paper-50) / 0.92)'
                      : 'rgb(var(--c-paper-50) / 0.8)'
                  }
                  stroke="rgb(var(--c-rule) / 0.65)"
                  strokeWidth={c.depth === 0 ? 1.4 : 1}
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>

            {/* Spray */}
            <g>
              {spray.map((s, i) => (
                <circle
                  key={i}
                  cx={s.x} cy={s.y} r={s.radius}
                  fill="rgb(var(--c-paper-50) / 0.9)"
                  stroke="rgb(var(--c-rule) / 0.4)"
                  strokeWidth="0.8"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </g>
          </g>

          {/* ── Near swell ────────────────────────────────────── */}
          <path
            d={SWELL_FRONT}
            fill="rgb(var(--c-accent-wash) / 0.75)"
            stroke="rgb(var(--c-rule) / 0.45)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </svg>
    </div>
  )
}
