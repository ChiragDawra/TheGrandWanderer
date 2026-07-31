'use client'
import { useState } from 'react'
import Chapter from '@/components/chapters/Chapter'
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

  Surface: paper. The cabinet is cream and the case study inside a
  drawer is ink — so opening one is a change of material, not just a
  change of height. It also puts the two halves of a drawer on
  opposite surfaces deliberately, where before the specimen label was
  a cream panel and the case study simply sat on the bare chapter.
  ───────────────────────────────────────────────────────────────
*/
export default function Archive() {
  /*
    Everything starts shut.

    This used to open the first drawer on mount, on the reasoning that
    a wall of closed fronts reads as undifferentiated. But it also
    meant the chapter chose a file for you, and the one interaction
    the cabinet has — pulling a drawer — had already been performed
    once before you arrived.
  */
  const [openNum, setOpenNum] = useState<string | null>(null)

  return (
    <Chapter
      id="archive"
      surface="paper"
      ariaLabel="Archive"
      className="min-h-svh"
    >
      <header className="mx-auto mb-10 flex max-w-5xl items-start justify-between gap-8">
        <span className="font-mono text-label tracking-[0.35em] text-accent">
          05 &mdash; THE ARCHIVE
        </span>
        <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
          FOUR FILES &middot; PULL TO READ
        </span>
      </header>

      <div className="mx-auto max-w-5xl border-y border-edge/70">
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
    </Chapter>
  )
}

/* ── What is inside a pulled drawer ──────────────────────────── */

function DrawerContents({ drawer: d }: { drawer: Drawer }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_1fr]">
      {/* Specimen label */}
      <MuseumCard accession={d.accession} title={d.name} subtitle={d.tag}>
        <p>{d.desc}</p>
        <p className="mt-3 border-t border-edge/60 pt-3 text-fg-muted/85">
          {d.depth}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
          {d.stack.map((s) => (
            <li
              key={s}
              className="border border-edge/70 px-2 py-0.5 font-mono text-label tracking-[0.15em] text-fg-muted"
            >
              {s}
            </li>
          ))}
        </ul>
      </MuseumCard>

      {/*
        Case study, where one is filed.

        Ink, like the label beside it — a pulled drawer is a dark file
        lying open on a cream cabinet, and both halves belong to the
        file. `data-surface` is what lets its contents and the cursor
        invert without either knowing the chapter is cream.

        It stays on surface-ink while the label goes a step deeper, so
        the two panels are readably distinct from each other as well as
        from the page.
      */}
      {d.caseStudy ? (
        <article
          data-surface="ink"
          className="flex flex-col justify-between border border-rule/40 bg-bg p-5 text-fg"
        >
          <div>
            <span className="font-mono text-label tracking-[0.3em] text-accent">
              CASE STUDY
            </span>
            <h4 className="mt-2 font-display text-title font-bold leading-none text-fg">
              {d.caseStudy.headline}
            </h4>
            <p className="mt-3 font-sans text-caption leading-relaxed text-fg/85">
              {d.caseStudy.summary}
            </p>
            <ul className="mt-4 space-y-1.5">
              {d.caseStudy.findings.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span
                    aria-hidden
                    className="mt-[7px] block h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span className="font-mono text-label leading-relaxed tracking-[0.1em] text-fg-muted/85">
                    {f}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/*
            Metric label was /50 here and the empty state below was
            /35, both on 9-11px mono — under AA on either surface.
            Muted type does not go below /70 anywhere in this chapter.
          */}
          <div className="mt-6 flex items-end justify-between border-t border-rule/30 pt-4">
            <span className="font-display text-display font-bold leading-none text-accent">
              {d.caseStudy.metric.value}
            </span>
            <span className="pb-1 font-mono text-label tracking-[0.25em] text-fg-muted/80">
              {d.caseStudy.metric.label.toUpperCase()}
            </span>
          </div>
        </article>
      ) : (
        /*
          The empty slot is ink too. It was the one panel left on the
          page's own cream, with a dashed cream border and cream type —
          three values within a few steps of each other, so an empty
          drawer read as a rendering fault rather than as a blank form.
          On ink it is legibly, deliberately empty.
        */
        <div
          data-surface="ink"
          className="flex items-center justify-center border border-dashed border-edge bg-bg p-5"
        >
          <span className="text-center font-mono text-label leading-relaxed tracking-[0.2em] text-fg-muted">
            NO CASE STUDY FILED
            <span className="mt-1 block text-fg/70">{d.accession}</span>
          </span>
        </div>
      )}
    </div>
  )
}
