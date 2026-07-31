'use client'
import { useRef, useState } from 'react'
import { motion, useTransform, useMotionValueEvent } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import Notebook from '@/components/objects/Notebook'
import TravelTicket from '@/components/objects/TravelTicket'
import { useSceneProgress } from '@/hooks/useSceneProgress'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useNarrowViewport } from '@/hooks/useNarrowViewport'
import { ENTRIES, GENRES, ARTISTS, TRACKS, type Entry } from '@/content/chapters/journal'

/*
  ── 06 JOURNAL ─────────────────────────────────────────────────
  Composition archetype: SPREAD SEQUENCE, READ SIDEWAYS.

  The other paper chapter, 02 Passport, is a single portrait document
  read down the vertical axis. This one is the opposite axis on purpose:
  a book traversed horizontally, one spread at a time, so the two paper
  chapters cannot be mistaken for the same layout wearing new content.

  The music ephemera arrive here as things tucked between the pages —
  a ticket stub, a line about what was playing, artists pencilled into
  the margin. They are inserts in someone's journal, which is what the
  orphaned SoundSection's bars-and-lists never managed to be.

  Motion signature: page turn. Each spread rotates through the fold as
  it crosses the centre of the viewport, and dims as it leaves.

  Under reduced motion — or on a screen too narrow to hold a spread —
  the book is unbound: every spread stacks in document order, nothing
  pinned, nothing scrubbed.
  ───────────────────────────────────────────────────────────────
*/

/** Where the traverse starts and ends inside the scene's pass. */
const TRAVERSE: [number, number] = [0.04, 0.96]

export default function Journal() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const progress = useSceneProgress(sceneRef, ['start start', 'end end'])
  const reduced  = useReducedMotion()
  const narrow   = useNarrowViewport()
  const [current, setCurrent] = useState(0)

  const count = ENTRIES.length
  const [from, to] = TRAVERSE

  /*
    Two reasons to unbind the book and read it straight down: the user
    asked for reduced motion, or the screen is too narrow to hold a
    spread. A phone gets one page-width column either way, so pinning
    it and dragging it sideways would be motion spent on nothing.
  */
  const unbound = reduced || narrow

  // The track is `count` spreads wide, so shifting it by (count-1)/count
  // of its OWN width lands the last spread exactly in frame.
  const x = useTransform(progress, TRAVERSE, ['0%', `-${((count - 1) / count) * 100}%`])

  useMotionValueEvent(progress, 'change', (p) => {
    const t = Math.min(Math.max((p - from) / (to - from), 0), 1)
    setCurrent(Math.round(t * (count - 1)))
  })

  return (
    <div
      ref={sceneRef}
      id="journal"
      className="relative"
      // Roughly one viewport of scroll per spread, plus the dwell the
      // sticky pass needs at each end.
      style={{ height: unbound ? 'auto' : `${count * 90}vh` }}
    >
      <section
        className={`
          ${unbound ? 'relative' : 'sticky top-0 h-screen overflow-hidden'}
          flex w-full flex-col bg-surface-ink px-chapter-x py-chapter-y
        `}
        data-cursor="light"
        aria-label="Journal"
      >
        <header className="relative z-20 mb-6 flex items-start justify-between gap-8">
          <span className="font-mono text-label tracking-[0.35em] text-accent">
            06 &mdash; THE JOURNAL
          </span>
          <span className="font-mono text-label tracking-[0.25em] text-text-on-ink-muted/45">
            {count} SPREADS &middot; {unbound ? 'UNBOUND' : 'SCROLL TO TURN'}
          </span>
        </header>

        {unbound ? (
          /*
            Unbound: the same spreads, read straight down, each at its
            own natural height. Same rail clearance as the bound book.
          */
          <div className="flex flex-col gap-10 pr-10 md:pr-16">
            {ENTRIES.map((e, i) => (
              <Spread key={e.num} entry={e} index={i} />
            ))}
          </div>
        ) : (
          <>
            {/*
              ── The book ──────────────────────────────────────
              The extra right padding is clearance for the chapter
              rail. Every other chapter is dark behind it, but a
              spread runs the full width in cream, and brass rail
              type on cream paper is close to unreadable.
            */}
            <div className="relative flex-1 pr-10 [perspective:1800px] md:pr-16">
              <motion.div
                className="flex h-full"
                style={{ x, width: `${count * 100}%`, transformStyle: 'preserve-3d' }}
              >
                {ENTRIES.map((e, i) => (
                  <Leaf key={e.num} index={i} count={count} progress={progress}>
                    <Spread entry={e} index={i} />
                  </Leaf>
                ))}
              </motion.div>
            </div>

            {/* ── Folio rail ──────────────────────────────────── */}
            <footer className="relative z-20 mt-5 flex items-end justify-between gap-6 border-t border-accent-rule/15 pt-4">
              <ol className="flex items-center gap-2" aria-hidden>
                {ENTRIES.map((e, i) => (
                  <li
                    key={e.num}
                    className={`h-px transition-all duration-300 ${
                      i === current ? 'w-10 bg-accent' : 'w-5 bg-accent-rule/25'
                    }`}
                  />
                ))}
              </ol>
              <span className="font-mono text-label tracking-[0.25em] text-text-on-ink-muted/50">
                {ENTRIES[current].place.toUpperCase()} &middot; {ENTRIES[current].year}
              </span>
            </footer>
          </>
        )}
      </section>
    </div>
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
  children: React.ReactNode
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

/* ── One spread ──────────────────────────────────────────────── */

function Spread({ entry: e, index }: { entry: Entry; index: number }) {
  const track  = TRACKS[index % TRACKS.length]
  const folio  = [`${e.num} / ${String(ENTRIES.length).padStart(2, '0')}`, e.tag] as [string, string]
  const origin = index === 0 ? 'Home' : ENTRIES[index - 1].place

  return (
    <Notebook
      accent={e.accent}
      folio={folio}
      left={
        <div>
          <span
            className="font-display text-display font-bold leading-none"
            style={{ color: `rgb(var(--c-${e.accent}))` }}
          >
            {e.num}
          </span>
          <h3 className="mt-3 font-display text-title font-bold leading-none">{e.place}</h3>
          <p className="mt-2 font-mono text-label tracking-[0.25em] text-text-on-paper-muted/75">
            {e.region.toUpperCase()}
          </p>

          <dl className="mt-6 grid max-w-xs grid-cols-2 gap-x-6 gap-y-3 border-t border-edge-on-paper/45 pt-4">
            {[
              ['Latitude', e.lat],
              ['Longitude', e.lon],
              ['Logged', e.year],
              ['Temperature', e.temp],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-label tracking-[0.2em] text-text-on-paper-muted/65">
                  {label.toUpperCase()}
                </dt>
                <dd className="mt-0.5 font-mono text-caption">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Marginalia — pencilled in, not designed in */}
          <Marginalia index={index} />
        </div>
      }
      right={
        <div>
          <p className="font-display text-lead italic leading-relaxed text-text-on-paper/85">
            &ldquo;{e.note}&rdquo;
          </p>

          {/* Tucked in: the stub that got you here */}
          <div className="mt-7">
            <TravelTicket
              from={origin}
              to={e.place}
              code={`${e.place.slice(0, 3).toUpperCase()}·${e.num}`}
              date={e.year}
              rotate={index % 2 === 0 ? -1.6 : 1.4}
              on="paper"
            />
          </div>

          {/* Tucked in: what was playing */}
          <p className="mt-6 border-t border-edge-on-paper/45 pt-3 font-mono text-label leading-relaxed tracking-[0.18em] text-text-on-paper-muted/80">
            ON THE HEADPHONES
            <span className="mt-1 block text-text-on-paper">
              {track.title} &mdash; {track.artist} &middot; {track.dur}
            </span>
          </p>
        </div>
      }
    />
  )
}

/*
  The music ephemera, distributed rather than gathered: affinities on
  the first spread, the year's rotation on the last. Gathering them in
  one place would rebuild the standalone sound chapter this content was
  salvaged out of.
*/
function Marginalia({ index }: { index: number }) {
  if (index === 0) {
    return (
      <ul className="mt-6 space-y-1">
        {GENRES.map((g) => (
          <li
            key={g.name}
            className="font-mono text-label tracking-[0.15em] text-text-on-paper-muted/70"
          >
            <span style={{ color: `rgb(var(--c-${g.accent}))` }}>&mdash;</span> {g.name} &middot; {g.pct}
          </li>
        ))}
      </ul>
    )
  }

  if (index === ENTRIES.length - 1) {
    return (
      <p className="mt-6 max-w-xs font-mono text-label leading-relaxed tracking-[0.15em] text-text-on-paper-muted/70">
        ON REPEAT
        <span className="mt-1 block text-text-on-paper/80">{ARTISTS.join(' · ')}</span>
      </p>
    )
  }

  return null
}
