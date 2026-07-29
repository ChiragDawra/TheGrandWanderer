'use client'
import type { ReactNode } from 'react'

/*
  Museum card. Bible 06-Component-Library.

  A specimen label: accession number, title, and a short description
  set the way a caption beside an exhibit is set. It is deliberately
  not a "feature card" — 06-Component-Library forbids those — so it
  has no shadow, no rounded corners and no hover lift of its own. It
  is a printed label lying inside a drawer.
*/

interface Props {
  accession: string
  title: string
  subtitle?: string
  children?: ReactNode
}

export default function MuseumCard({ accession, title, subtitle, children }: Props) {
  return (
    <div className="border border-edge-on-paper/60 bg-surface-paper p-5 text-text-on-paper">
      <div className="flex items-baseline justify-between gap-4 border-b border-edge-on-paper/45 pb-2">
        <span className="font-mono text-label tracking-[0.25em] text-text-on-paper-muted/75">
          {accession}
        </span>
        {subtitle && (
          <span className="text-right font-mono text-label tracking-[0.2em] text-text-on-paper-muted/60">
            {subtitle.toUpperCase()}
          </span>
        )}
      </div>

      <h4 className="mt-3 font-display text-lead font-bold leading-tight">{title}</h4>

      {children && (
        <div className="mt-2 font-sans text-caption leading-relaxed text-text-on-paper/75">
          {children}
        </div>
      )}
    </div>
  )
}
