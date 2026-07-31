'use client'
import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import Chapter from '@/components/chapters/Chapter'
import { BlueprintSheet, BlueprintGlyph } from '@/components/objects/Blueprint'
import { useSceneProgress } from '@/hooks/useSceneProgress'
import { useViewport } from '@/hooks/useViewport'
import { TOOLS, type Tool } from '@/content/chapters/workshop'

/*
  ── 04 WORKSHOP ────────────────────────────────────────────────
  Composition archetype: ANNOTATED TECHNICAL DRAWING.

  Skills as instruments on a drawing sheet, each with a leader line
  running out to a numbered callout — the way a real drawing annotates
  a part. The tools are placed like objects arranged on a bench, at
  authored positions that overlap the grid rather than snapping to it,
  which is what keeps this from collapsing back into the bento grid it
  replaces.

  Motion signature: the leader lines draw themselves as the sheet is
  read, then each callout inks in behind its own line.

  Surface: ink. This chapter's look is unchanged — it is the one the
  others were measured against when the cream/ink rhythm was set.
  ───────────────────────────────────────────────────────────────
*/
export default function Workshop() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const progress = useSceneProgress(sceneRef)
  const { narrow, reduced, mounted } = useViewport()

  /*
    Below `md` the instruments come off the sheet.

    Their positions are authored percentages, which only holds while
    the sheet is wider than a callout: at 390px a `58vw` callout is
    most of the plane, so four of them at fixed percentages land on
    top of each other. On a phone the sheet becomes a backdrop and the
    callouts read down it as a list — same leader lines, same draw and
    ink motions, just no longer pretending to be pinned to a drawing.
  */
  const onSheet = !(narrow && mounted)

  return (
    <Chapter
      id="workshop"
      surface="ink"
      ariaLabel="Workshop"
      className="min-h-svh overflow-hidden"
    >
      <div ref={sceneRef}>
        <header className="relative z-20 mb-8 flex items-start justify-between gap-8">
          <span className="font-mono text-label tracking-[0.35em] text-accent">
            04 &mdash; THE WORKSHOP
          </span>
          <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
            INSTRUMENTS &middot; NOT A RÉSUMÉ
          </span>
        </header>

        {/* ── The sheet ───────────────────────────────────────────── */}
        <div className={onSheet ? 'relative h-[128vh] w-full md:h-[76vh]' : 'relative w-full'}>
          <BlueprintSheet>
            {onSheet ? (
              TOOLS.map((tool, i) => (
                <ToolCallout
                  key={tool.num}
                  tool={tool}
                  index={i}
                  progress={progress}
                  reduced={reduced}
                  onSheet
                />
              ))
            ) : (
              <ul className="flex flex-col gap-8 p-5">
                {TOOLS.map((tool, i) => (
                  <li key={tool.num}>
                    <ToolCallout
                      tool={tool}
                      index={i}
                      progress={progress}
                      reduced={reduced}
                      onSheet={false}
                    />
                  </li>
                ))}
              </ul>
            )}
          </BlueprintSheet>
        </div>
      </div>
    </Chapter>
  )
}

/* ── One annotated instrument ────────────────────────────────── */

function ToolCallout({
  tool: t,
  index,
  progress,
  reduced,
  onSheet,
}: {
  tool: Tool
  index: number
  progress: ReturnType<typeof useSceneProgress>
  reduced: boolean
  /** False stacks it in flow instead of pinning it to the drawing. */
  onSheet: boolean
}) {
  // Staggered across the middle of the scene's pass, so the sheet
  // annotates itself progressively rather than all at once.
  const at = 0.12 + (index / TOOLS.length) * 0.5
  const draw    = useTransform(progress, [at, at + 0.10], [0, 1])
  const opacity = useTransform(progress, [at + 0.04, at + 0.14], [0, 1])

  const right = t.side === 'right'

  return (
    <div
      className={onSheet ? 'absolute z-10' : 'relative z-10'}
      style={
        onSheet
          ? { left: `${t.x}%`, top: `${t.y}%`, transform: 'translate(-30px, -30px)' }
          : undefined
      }
    >
      {/* Stacked, every callout reads left-to-right; side is a sheet idea. */}
      <div className={`flex items-start gap-3 ${right || !onSheet ? '' : 'flex-row-reverse'}`}>
        {/* Instrument */}
        <span className="shrink-0" style={{ color: `rgb(var(--c-${t.accent}))` }}>
          <BlueprintGlyph glyph={t.glyph} />
        </span>

        {/* Leader line — drawn, not implied */}
        <svg width="34" height="60" viewBox="0 0 34 60" aria-hidden className="mt-6 shrink-0">
          <motion.path
            d={right || !onSheet ? 'M0 8 L18 8 L34 2' : 'M34 8 L16 8 L0 2'}
            fill="none"
            stroke={`rgb(var(--c-${t.accent}) / 0.75)`}
            strokeWidth="1"
            style={reduced ? { pathLength: 1 } : { pathLength: draw }}
          />
        </svg>

        {/* Callout */}
        <motion.div
          className={
            onSheet
              ? `w-[min(58vw,230px)] ${right ? 'text-left' : 'text-right'}`
              : 'min-w-0 flex-1 text-left'
          }
          style={{ opacity: reduced ? 1 : opacity }}
        >
          <div
            className="font-mono text-label tracking-[0.3em]"
            style={{ color: `rgb(var(--c-${t.accent}))` }}
          >
            {t.num}
          </div>
          <h3 className="mt-1 font-display text-lead font-bold leading-tight text-fg">
            {t.name}
          </h3>
          <p className="mt-1.5 font-sans text-caption leading-relaxed text-fg-muted/85">
            {t.desc}
          </p>
          {t.stat && (
            <p className="mt-2 font-mono text-label tracking-[0.2em] text-accent">
              {t.stat} &middot; {t.statLabel}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  )
}
