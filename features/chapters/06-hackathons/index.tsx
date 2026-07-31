'use client'
import { useRef } from 'react'
import Chapter from '@/components/chapters/Chapter'
import BookSpread, { bookHeight } from '@/components/objects/BookSpread'
import Notebook from '@/components/objects/Notebook'
import TravelTicket from '@/components/objects/TravelTicket'
import { useSceneProgress } from '@/hooks/useSceneProgress'
import { useViewport } from '@/hooks/useViewport'
import { HACKATHONS, type Hackathon } from '@/content/chapters/hackathons'

/*
  ── 06 HACKATHONS ──────────────────────────────────────────────
  Composition archetype: SPREAD SEQUENCE, READ SIDEWAYS.

  A bound log of events, in the order they happened. The page-turn
  lives here rather than in the journal because this is the chapter
  where sequence is the content: these are dated entries in a record,
  and turning a page to reach the next one is what the motion means.
  The journal is a set of places, which has no such order.

  Each spread is one event: the clock and the stack on the verso, what
  actually got built on the recto, with the ticket stub for the trip
  tucked in beside it.

  Motion signature: page turn — the same fold, drawn by BookSpread.

  Under reduced motion, or on a screen too narrow to hold a spread,
  the log is unbound: every entry stacks in order, nothing pinned.
  ───────────────────────────────────────────────────────────────
*/
export default function Hackathons() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const progress = useSceneProgress(sceneRef, ['start start', 'end end'])
  const { narrow, reduced, mounted } = useViewport()

  /*
    Unbind for reduced motion, or for a screen too narrow to hold two
    facing pages. `mounted` keeps the server rendering the unbound form
    — the narrow predicate cannot be known before hydration, and a
    phone briefly painting a pinned three-viewport traverse before
    correcting itself is worse than never pinning at all.
  */
  const unbound = reduced || (narrow && mounted)

  const count = HACKATHONS.length

  return (
    <Chapter
      id="hackathons"
      surface="ink"
      ariaLabel="Hackathons"
      className={unbound ? 'flex flex-col' : 'flex h-svh flex-col'}
      scene={{ ref: sceneRef, height: bookHeight(count), pinned: !unbound }}
    >
      <header className="relative z-20 mb-6 flex items-start justify-between gap-8">
        <span className="font-mono text-label tracking-[0.35em] text-accent">
          06 &mdash; THE HACKATHONS
        </span>
        <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
          {count} ENTRIES &middot; {unbound ? 'UNBOUND' : 'SCROLL TO TURN'}
        </span>
      </header>

      <BookSpread
        items={HACKATHONS}
        keyOf={(h) => h.num}
        renderItem={(h, i) => <Log entry={h} index={i} />}
        folioLabel={(h) => `${h.host.toUpperCase()} · ${h.year}`}
        progress={progress}
        unbound={unbound}
      />
    </Chapter>
  )
}

/* ── One logged event ────────────────────────────────────────── */

function Log({ entry: h, index }: { entry: Hackathon; index: number }) {
  const folio = [
    `${h.num} / ${String(HACKATHONS.length).padStart(2, '0')}`,
    h.tag,
  ] as [string, string]

  return (
    <Notebook
      accent={h.accent}
      folio={folio}
      left={
        <div>
          <span
            className="font-display text-display font-bold leading-none"
            style={{ color: `rgb(var(--c-${h.accent}))` }}
          >
            {h.num}
          </span>
          <h3 className="mt-3 font-display text-title font-bold leading-none">
            {h.name}
          </h3>
          <p className="mt-2 font-mono text-label tracking-[0.25em] text-text-on-paper-muted/75">
            {h.host.toUpperCase()}
          </p>

          <dl className="mt-6 grid max-w-xs grid-cols-2 gap-x-6 gap-y-3 border-t border-edge-on-paper/45 pt-4">
            {[
              ['Held at', h.region],
              ['Year', h.year],
              ['On the clock', h.duration],
              ['Outcome', h.result || 'Not yet filed'],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-label tracking-[0.2em] text-text-on-paper-muted/65">
                  {label.toUpperCase()}
                </dt>
                <dd className="mt-0.5 font-mono text-caption">{value}</dd>
              </div>
            ))}
          </dl>

          {h.stack.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5">
              {h.stack.map((s) => (
                <li
                  key={s}
                  className="border border-edge-on-paper/50 px-2 py-0.5 font-mono text-label tracking-[0.15em] text-text-on-paper-muted"
                >
                  {s}
                </li>
              ))}
            </ul>
          )}
        </div>
      }
      right={
        h.pending ? (
          /*
            An event that happened but is not written up yet. It gets
            the page it is owed, blank — a log with a gap in it is
            still an honest log, and dropping the entry would quietly
            claim there were only two.
          */
          <div className="flex h-full flex-col justify-center">
            <p className="font-mono text-label tracking-[0.3em] text-text-on-paper-muted/70">
              ENTRY PENDING
            </p>
            <p className="mt-3 max-w-xs font-display text-lead italic leading-relaxed text-text-on-paper/60">
              A second event at {h.host}. Written up when the notes are
              dug out of the right notebook.
            </p>
            <span
              aria-hidden
              className="mt-6 block h-px w-32 bg-edge-on-paper/60"
            />
          </div>
        ) : (
          <div>
            <p className="font-display text-lead italic leading-relaxed text-text-on-paper/85">
              &ldquo;{h.note}&rdquo;
            </p>

            {/* Tucked in: the stub that got you there */}
            <div className="mt-7">
              <TravelTicket
                from="Home"
                to={h.host}
                code={`${h.name.slice(0, 3).toUpperCase()}·${h.num}`}
                date={h.year}
                rotate={index % 2 === 0 ? -1.6 : 1.4}
                on="paper"
              />
            </div>

            <p className="mt-6 border-t border-edge-on-paper/45 pt-3 font-mono text-label leading-relaxed tracking-[0.18em] text-text-on-paper-muted/80">
              ON THE CLOCK
              <span className="mt-1 block text-text-on-paper">
                {h.duration} &middot; {h.result}
              </span>
            </p>
          </div>
        )
      }
    />
  )
}
