'use client'
import type { ReactNode } from 'react'
import type { PaletteKey } from '@/lib/tokens'

/*
  Notebook. Bible 06-Component-Library.

  One open spread: two facing pages with the gutter between them. The
  gutter is the whole point — it is what makes two columns read as one
  sheet folded down the middle rather than as a pair of cards, so it is
  drawn as a real shadow gradient rather than implied by a border.

  The verso (left) is the clean page the entry is headed on; the recto
  (right) is ruled, because that is the page you actually write on.

  Below md the spread unfolds into a single column: a phone cannot hold
  two facing pages at a legible measure, and a squeezed spread reads as
  a broken grid rather than a book.
*/

interface Props {
  /** Verso — the left-hand page. */
  left: ReactNode
  /** Recto — the right-hand, ruled page. */
  right: ReactNode
  /** Folio marks, printed in the outer bottom corners. */
  folio: [string, string]
  /** Colours the head rule. Ties a spread to its entry. */
  accent?: PaletteKey
}

export default function Notebook({ left, right, folio, accent = 'brass-500' }: Props) {
  return (
    <article
      /* Paper laid on whatever surface the chapter is — the cursor
         and any role-coloured type inside invert accordingly. */
      data-surface="paper"
      className="relative flex h-full w-full flex-col bg-surface-paper text-text-on-paper shadow-2xl"
    >
      {/* Head rule — the entry's colour, run across both pages */}
      <span
        aria-hidden
        className="block h-[3px] w-full shrink-0"
        style={{ background: `rgb(var(--c-${accent}) / 0.85)` }}
      />

      <div className="relative grid flex-1 grid-cols-1 md:grid-cols-2">
        {/* Verso */}
        <div className="flex flex-col justify-between px-6 py-7 md:px-9">
          {left}
          <span className="mt-6 font-mono text-label tracking-[0.3em] text-text-on-paper-muted/55">
            {folio[0]}
          </span>
        </div>

        {/* Recto — ruled */}
        <div
          className="flex flex-col justify-between border-t border-edge-on-paper/45 px-6 py-7 md:border-l md:border-t-0 md:px-9"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, transparent 0 27px, rgb(var(--c-edge-on-paper) / 0.28) 27px 28px)',
          }}
        >
          {right}
          <span className="mt-6 text-right font-mono text-label tracking-[0.3em] text-text-on-paper-muted/55">
            {folio[1]}
          </span>
        </div>

        {/*
          The gutter. Two gradients meeting at the fold, so the paper
          appears to curve into the binding from both sides.
        */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-16 -translate-x-1/2 md:block"
          style={{
            background:
              'linear-gradient(to right, transparent, rgb(var(--c-ink-800) / 0.10) 46%, rgb(var(--c-ink-800) / 0.16) 50%, rgb(var(--c-ink-800) / 0.10) 54%, transparent)',
          }}
        />
      </div>
    </article>
  )
}
