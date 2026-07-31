'use client'
import { useState, type ReactNode } from 'react'
import { motion, useTransform, useMotionValueEvent } from 'framer-motion'
import type { MotionValue } from 'framer-motion'

/*
  Book spread traverse.

  A sequence of spreads read sideways: the track is pinned while the
  page under it turns, each leaf rotating through the fold as it
  crosses the centre of the viewport and dimming as it leaves.

  This was 06 Journal's rig, inlined in that chapter. It moved out here
  when the page-turn moved to 06 Hackathons — a hackathon log is a
  bound record of events in order, which is exactly what the motion
  says, while the journal wanted something that was not another book.
  Extracting it rather than copying it means there is one page-turn in
  the site and it cannot drift into two.

  The caller owns the scroll scene: it holds the ref, decides the
  driver height, and passes the progress value down. This component
  owns everything from the fold inward.
*/

/** Where the traverse starts and ends inside the scene's pass. */
export const TRAVERSE: [number, number] = [0.04, 0.96]

/** Driver height for `count` spreads — roughly a viewport each, plus dwell. */
export function bookHeight(count: number): string {
  return `${count * 90}vh`
}

interface Props<T> {
  items: readonly T[]
  keyOf: (item: T, index: number) => string
  renderItem: (item: T, index: number) => ReactNode
  /** Caption for the open spread, shown beside the folio rail. */
  folioLabel: (item: T, index: number) => string
  progress: MotionValue<number>
  /**
   * True stacks the spreads in document order with nothing pinned —
   * for reduced motion, or a screen too narrow to hold a spread.
   */
  unbound: boolean
}

export default function BookSpread<T>({
  items,
  keyOf,
  renderItem,
  folioLabel,
  progress,
  unbound,
}: Props<T>) {
  const [current, setCurrent] = useState(0)

  const count = items.length
  const [from, to] = TRAVERSE

  // The track is `count` spreads wide, so shifting it by (count-1)/count
  // of its OWN width lands the last spread exactly in frame.
  const x = useTransform(progress, TRAVERSE, ['0%', `-${((count - 1) / count) * 100}%`])

  useMotionValueEvent(progress, 'change', (p) => {
    const t = Math.min(Math.max((p - from) / (to - from), 0), 1)
    setCurrent(Math.round(t * (count - 1)))
  })

  if (unbound) {
    /* The same spreads, read straight down, each at its natural height. */
    return (
      <div className="flex flex-col gap-10">
        {items.map((item, i) => (
          <div key={keyOf(item, i)}>{renderItem(item, i)}</div>
        ))}
      </div>
    )
  }

  return (
    <>
      {/* ── The book ─────────────────────────────────────────── */}
      <div className="relative flex-1 [perspective:1800px]">
        <motion.div
          className="flex h-full"
          style={{ x, width: `${count * 100}%`, transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => (
            <Leaf key={keyOf(item, i)} index={i} count={count} progress={progress}>
              {renderItem(item, i)}
            </Leaf>
          ))}
        </motion.div>
      </div>

      {/* ── Folio rail ───────────────────────────────────────── */}
      <footer className="relative z-20 mt-5 flex items-end justify-between gap-6 border-t border-rule/30 pt-4">
        <ol className="flex items-center gap-2" aria-hidden>
          {items.map((item, i) => (
            <li
              key={keyOf(item, i)}
              className={`h-px transition-all duration-300 ${
                i === current ? 'w-10 bg-accent' : 'w-5 bg-rule/35'
              }`}
            />
          ))}
        </ol>
        <span className="font-mono text-label tracking-[0.25em] text-fg-muted/80">
          {folioLabel(items[current], current)}
        </span>
      </footer>
    </>
  )
}

/* ── One leaf turning through the fold ───────────────────────── */

function Leaf({
  index,
  count,
  progress,
  children,
}: {
  index: number
  count: number
  progress: MotionValue<number>
  children: ReactNode
}) {
  const [from, to] = TRAVERSE
  const span   = (to - from) / Math.max(count - 1, 1)
  const centre = from + index * span

  /*
    The window has to be clamped into [0,1]. A scroll-driven transform
    is handed off to a native ScrollTimeline, whose keyframe offsets
    ARE this input range — so the first leaf's `centre - span` (below
    zero) and the last leaf's `centre + span` (above one) are not
    merely clipped, they throw at mount:
      "Offsets must be monotonically non-decreasing."
  */
  const clamp  = (n: number) => Math.min(Math.max(n, 0), 1)
  const arc    = [clamp(centre - span), centre, clamp(centre + span)]

  // Approaching leaves are still angled into the binding; the one in
  // frame is flat; the one leaving has turned past it.
  const rotateY = useTransform(progress, arc, [14, 0, -14])
  const opacity = useTransform(progress, arc, [0.35, 1, 0.35])

  return (
    <motion.div
      className="h-full shrink-0 px-2"
      style={{ width: `${100 / count}%`, rotateY, opacity }}
    >
      {children}
    </motion.div>
  )
}
