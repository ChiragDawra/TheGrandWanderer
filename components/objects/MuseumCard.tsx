'use client'
import type { ReactNode } from 'react'

/*
  Museum card. Bible 06-Component-Library.

  A specimen label: accession number, title, and a short description
  set the way a caption beside an exhibit is set. It is deliberately
  not a "feature card" — 06-Component-Library forbids those — so it
  has no shadow, no rounded corners and no hover lift of its own. It
  is a printed label lying inside a drawer.

  It declares its own surface rather than assuming paper. On the cream
  archive page a cream label on cream stock had almost nothing to hold
  it apart from the page — the border was doing all the work. Ink is
  the default now: the drawer front is cream, and what is inside it is
  dark, so pulling one open is a change of material and not just a
  change of height.
*/

interface Props {
  accession: string
  title: string
  subtitle?: string
  children?: ReactNode
  /** Which surface the label itself is printed on. */
  surface?: 'ink' | 'paper'
}

export default function MuseumCard({
  accession,
  title,
  subtitle,
  children,
  surface = 'ink',
}: Props) {
  return (
    <div
      data-surface={surface}
      /*
        surface-ink-deep, not surface-ink. The cabinet front is already
        ink at that step, so a label printed on the same value read as
        a continuation of the drawer rather than as something lying
        inside it — the border was carrying the whole separation.
      */
      className={`border border-edge p-5 text-fg ${
        surface === 'ink' ? 'bg-surface-ink-deep' : 'bg-bg'
      }`}
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-edge/70 pb-2">
        <span className="font-mono text-label tracking-[0.25em] text-fg-muted">
          {accession}
        </span>
        {subtitle && (
          <span className="text-right font-mono text-label tracking-[0.2em] text-fg-muted">
            {subtitle.toUpperCase()}
          </span>
        )}
      </div>

      <h4 className="mt-3 font-display text-lead font-bold leading-tight">{title}</h4>

      {/*
        Body copy sits on the foreground colour at 85%, not on the
        muted one. `fg-muted` is paper-400 — a mid tone chosen to
        recede next to full-strength cream, which is the right job for
        a label or an accession number and the wrong one for the
        paragraph a reader is actually here for.
      */}
      {children && (
        <div className="mt-2 font-sans text-caption leading-relaxed text-fg/85">
          {children}
        </div>
      )}
    </div>
  )
}
