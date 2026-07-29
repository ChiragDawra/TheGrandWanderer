'use client'
import { useState } from 'react'
import ArchiveDrawer from '@/components/objects/ArchiveDrawer'
import MuseumCard from '@/components/objects/MuseumCard'
import { DRAWERS, type Drawer } from '@/content/chapters/archive'

/*
  ── 05 ARCHIVE ─────────────────────────────────────────────────
  Composition archetype: ACCORDION CABINET.

  A single column of wide drawer fronts. Pulling one open expands it
  in place and pushes the rest down, so the cabinet reorganises around
  the file you are reading — which is the behaviour a grid of cards
  cannot express, and the reason this chapter is a cabinet.

  One drawer open at a time, because that is how a card catalogue
  works and because it keeps the chapter's height honest.

  The Sentinel Ops case study — previously its own full chapter —
  lives inside its drawer. The detail belongs in the file.

  Motion signature: drawer pull, museum card lift.
  ───────────────────────────────────────────────────────────────
*/
export default function Archive() {
  // Open the first drawer by default so the chapter never reads as a
  // wall of shut, undifferentiated fronts.
  const [openNum, setOpenNum] = useState<string | null>(DRAWERS[0].num)

  return (
    <section
      id="archive"
      className="relative min-h-screen w-full bg-surface-ink px-chapter-x py-chapter-y"
      data-cursor="light"
      aria-label="Archive"
    >
      <header className="mx-auto mb-10 flex max-w-5xl items-start justify-between gap-8">
        <span className="font-mono text-label tracking-[0.35em] text-accent">
          05 &mdash; THE ARCHIVE
        </span>
        <span className="font-mono text-label tracking-[0.25em] text-text-on-ink-muted/45">
          FOUR FILES &middot; PULL TO READ
        </span>
      </header>

      <div className="mx-auto max-w-5xl border-y border-edge-on-ink/60">
        {DRAWERS.map((d) => (
          <ArchiveDrawer
            key={d.num}
            num={d.num}
            name={d.name}
            sub={d.sub}
            tag={d.tag}
            accession={d.accession}
            open={openNum === d.num}
            onToggle={() => setOpenNum(openNum === d.num ? null : d.num)}
          >
            <DrawerContents drawer={d} />
          </ArchiveDrawer>
        ))}
      </div>
    </section>
  )
}

/* ── What is inside a pulled drawer ──────────────────────────── */

function DrawerContents({ drawer: d }: { drawer: Drawer }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* Specimen label */}
      <MuseumCard accession={d.accession} title={d.name} subtitle={d.tag}>
        <p>{d.desc}</p>
        <p className="mt-3 border-t border-edge-on-paper/40 pt-3 text-text-on-paper/65">
          {d.depth}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
          {d.stack.map((s) => (
            <li
              key={s}
              className="border border-edge-on-paper/50 px-2 py-0.5 font-mono text-label tracking-[0.15em] text-text-on-paper-muted"
            >
              {s}
            </li>
          ))}
        </ul>
      </MuseumCard>

      {/* Case study, where one is filed */}
      {d.caseStudy ? (
        <article className="flex flex-col justify-between border border-accent-rule/25 p-5">
          <div>
            <span className="font-mono text-label tracking-[0.3em] text-accent">
              CASE STUDY
            </span>
            <h4 className="mt-2 font-display text-title font-bold leading-none text-text-on-ink">
              {d.caseStudy.headline}
            </h4>
            <p className="mt-3 font-sans text-caption leading-relaxed text-text-on-ink-muted/70">
              {d.caseStudy.summary}
            </p>
            <ul className="mt-4 space-y-1.5">
              {d.caseStudy.findings.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span
                    aria-hidden
                    className="mt-[7px] block h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span className="font-mono text-label leading-relaxed tracking-[0.1em] text-text-on-ink-muted/65">
                    {f}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-end justify-between border-t border-accent-rule/25 pt-4">
            <span className="font-display text-display font-bold leading-none text-accent">
              {d.caseStudy.metric.value}
            </span>
            <span className="pb-1 font-mono text-label tracking-[0.25em] text-text-on-ink-muted/50">
              {d.caseStudy.metric.label.toUpperCase()}
            </span>
          </div>
        </article>
      ) : (
        <div className="flex items-center justify-center border border-dashed border-edge-on-ink/60 p-5">
          <span className="text-center font-mono text-label leading-relaxed tracking-[0.2em] text-text-on-ink-muted/35">
            NO CASE STUDY FILED
            <span className="mt-1 block">{d.accession}</span>
          </span>
        </div>
      )}
    </div>
  )
}
