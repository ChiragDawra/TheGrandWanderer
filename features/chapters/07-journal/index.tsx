'use client'
import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import Chapter from '@/components/chapters/Chapter'
import TravelTicket from '@/components/objects/TravelTicket'
import { useSceneProgress } from '@/hooks/useSceneProgress'
import { useViewport } from '@/hooks/useViewport'
import { paperShift, stampImpact, staggerParent, revealOnce } from '@/lib/motion/primitives'
import { ENTRIES, GENRES, ARTISTS, TRACKS, type Entry } from '@/content/chapters/journal'

/*
  ── 07 JOURNAL ─────────────────────────────────────────────────
  Composition archetype: POSTCARD RAIL.

  Places, pinned down a page. This chapter used to be a book read
  sideways — the same page-turn that now belongs to 06 Hackathons,
  which took it because a hackathon log is genuinely sequential and a
  set of places is not. Two bound books back to back would also have
  read as one chapter wearing two coats.

  What replaces it is a rail: a hairline route threading down the page
  with a postcard pinned at each stop, offset left and right of the
  line the way the arrival plate breaks its own measure. The music
  ephemera stay where they were, tucked into the cards.

  Motion signature: paper shift and stamp impact, over a route that
  inks itself as you descend. Each card also drifts a little sideways
  as it passes — the lateral read the sideways book used to carry,
  without pinning the viewport to get it.

  There is no narrow-screen branch, and that is the point: one column
  with a route down it is already the phone layout, so every motion in
  this chapter runs everywhere.
  ───────────────────────────────────────────────────────────────
*/
export default function Journal() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const progress = useSceneProgress(sceneRef)
  const { reduced } = useViewport()

  // The route inks itself over the middle of the pass, so it is drawing
  // while the cards are arriving rather than before or after them.
  const draw = useTransform(progress, [0.05, 0.8], [0, 1])

  return (
    <Chapter
      id="journal"
      surface="paper"
      ariaLabel="Journal"
      className="min-h-svh"
    >
      <div ref={sceneRef}>
        <header className="relative z-20 mb-10 flex items-start justify-between gap-8">
          <span className="font-mono text-label tracking-[0.35em] text-accent">
            07 &mdash; THE JOURNAL
          </span>
          <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
            {ENTRIES.length} STOPS &middot; ONE ROUTE
          </span>
        </header>

        <div className="relative mx-auto max-w-4xl">
          {/*
            The route. One hairline threading every stop, inked as you
            descend — the same drawn-line idiom the map uses, turned on
            its side so it can be the spine of a column instead of a
            path across a plane.
          */}
          {/*
            `h-full` is required, not decorative. An <svg> takes its
            intrinsic size from the viewBox unless told otherwise, so
            `inset-y-0` alone left this 100px tall at the top of a
            3000px column — present in the DOM, drawing correctly, and
            invisible.
          */}
          <svg
            className="pointer-events-none absolute inset-y-0 left-[11px] h-full w-px md:left-1/2"
            viewBox="0 0 1 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            <line
              x1="0.5" y1="0" x2="0.5" y2="100"
              stroke="rgb(var(--c-rule) / 0.35)"
              strokeWidth="1"
              strokeDasharray="2 3"
              vectorEffect="non-scaling-stroke"
            />
            <motion.line
              x1="0.5" y1="0" x2="0.5" y2="100"
              stroke="rgb(var(--c-accent))"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              style={reduced ? { pathLength: 1 } : { pathLength: draw }}
            />
          </svg>

          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={revealOnce}
            variants={staggerParent({ reduced })}
            className="relative flex flex-col gap-14"
          >
            {ENTRIES.map((e, i) => (
              <Postcard
                key={e.num}
                entry={e}
                index={i}
                progress={progress}
                reduced={reduced}
              />
            ))}
          </motion.ol>
        </div>
      </div>
    </Chapter>
  )
}

/* ── One stop on the route ───────────────────────────────────── */

function Postcard({
  entry: e,
  index,
  progress,
  reduced,
}: {
  entry: Entry
  index: number
  progress: MotionValue<number>
  reduced: boolean
}) {
  const track  = TRACKS[index % TRACKS.length]
  const origin = index === 0 ? 'Home' : ENTRIES[index - 1].place
  const left   = index % 2 === 0

  /*
    Lateral drift. Cards ease toward the route as they cross the
    viewport and away again as they leave, alternating sides — a small
    sideways component to a vertical read, which is what carries over
    from the sideways book without a pinned scene to get it.

    The window is clamped into [0,1] for the same reason the old page
    fold's was: these offsets become native ScrollTimeline keyframes,
    and an out-of-range one throws rather than clipping.
  */
  const span  = 1 / ENTRIES.length
  const at    = index * span
  const clamp = (n: number) => Math.min(Math.max(n, 0), 1)
  const drift = useTransform(
    progress,
    [clamp(at - span), clamp(at + span * 0.5), clamp(at + span * 2)],
    left ? [-26, 0, 26] : [26, 0, -26],
  )

  return (
    <motion.li
      variants={paperShift({ reduced })}
      className={`relative pl-12 md:w-1/2 md:pl-0 ${
        left ? 'md:self-start md:pr-12 md:text-right' : 'md:self-end md:pl-12'
      }`}
    >
      {/* The stop itself, sitting on the route */}
      <motion.span
        aria-hidden
        variants={stampImpact({ reduced })}
        className={`absolute left-[7px] top-2 block h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg ${
          left ? 'md:left-auto md:-right-[5px]' : 'md:-left-[5px]'
        }`}
      />

      <motion.article
        style={reduced ? undefined : { x: drift }}
        className="border border-edge bg-surface-paper p-5 shadow-sm"
      >
        <div className="flex items-baseline justify-between gap-4 border-b border-edge/60 pb-2">
          <span
            className="font-display text-title font-bold leading-none"
            style={{ color: `rgb(var(--c-${e.accent}))` }}
          >
            {e.num}
          </span>
          <span className="font-mono text-label tracking-[0.25em] text-fg-muted/80">
            {e.year} &middot; {e.temp}
          </span>
        </div>

        <h3 className="mt-3 font-display text-title font-bold leading-none text-fg">
          {e.place}
        </h3>
        <p className="mt-1 font-mono text-label tracking-[0.25em] text-fg-muted/80">
          {e.region.toUpperCase()}
        </p>

        <p className="mt-4 font-display text-lead italic leading-relaxed text-fg/85">
          &ldquo;{e.note}&rdquo;
        </p>

        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 border-t border-edge/60 pt-3 md:justify-end">
          {[
            ['Latitude', e.lat],
            ['Longitude', e.lon],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="font-mono text-label tracking-[0.2em] text-fg-muted/75">
                {label.toUpperCase()}
              </dt>
              <dd className="mt-0.5 font-mono text-caption text-fg">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Tucked in: the stub that got you here */}
        <div className="mt-6 md:flex md:justify-end">
          <TravelTicket
            from={origin}
            to={e.place}
            code={`${e.place.slice(0, 3).toUpperCase()}·${e.num}`}
            date={e.year}
            rotate={left ? -1.6 : 1.4}
            on="paper"
          />
        </div>

        {/* Tucked in: what was playing */}
        <p className="mt-5 border-t border-edge/60 pt-3 font-mono text-label leading-relaxed tracking-[0.18em] text-fg-muted/85">
          ON THE HEADPHONES
          <span className="mt-1 block text-fg">
            {track.title} &mdash; {track.artist} &middot; {track.dur}
          </span>
        </p>

        <Marginalia index={index} />
      </motion.article>
    </motion.li>
  )
}

/*
  The music ephemera, distributed rather than gathered: affinities on
  the first card, the year's rotation on the last. Gathering them in
  one place would rebuild the standalone sound chapter this content was
  salvaged out of.
*/
function Marginalia({ index }: { index: number }) {
  if (index === 0) {
    return (
      <ul className="mt-5 space-y-1 border-t border-edge/60 pt-3">
        {GENRES.map((g) => (
          <li
            key={g.name}
            className="font-mono text-label tracking-[0.15em] text-fg-muted/85"
          >
            <span style={{ color: `rgb(var(--c-${g.accent}))` }}>&mdash;</span> {g.name} &middot; {g.pct}
          </li>
        ))}
      </ul>
    )
  }

  if (index === ENTRIES.length - 1) {
    return (
      <p className="mt-5 border-t border-edge/60 pt-3 font-mono text-label leading-relaxed tracking-[0.15em] text-fg-muted/85">
        ON REPEAT
        <span className="mt-1 block text-fg">{ARTISTS.join(' · ')}</span>
      </p>
    )
  }

  return null
}
