'use client'
import type { ReactNode } from 'react'
import type { Glyph } from '@/content/chapters/workshop'
import { TITLE_BLOCK } from '@/content/chapters/workshop'

/*
  Blueprint. Bible 06-Component-Library.

  Provides the drawing-sheet chrome — fine grid, drawn border, corner
  registration marks, and a title block in the bottom-right the way a
  real technical drawing carries one. Tools are placed on it by the
  chapter; this component owns only the sheet.
*/

export function BlueprintSheet({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full w-full">
      {/* Fine grid */}
      <svg className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <pattern id="bp-fine" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="rgb(var(--c-accent-rule) / 0.07)" strokeWidth="0.5" />
          </pattern>
          <pattern id="bp-coarse" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M80 0H0V80" fill="none" stroke="rgb(var(--c-accent-rule) / 0.13)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bp-fine)" />
        <rect width="100%" height="100%" fill="url(#bp-coarse)" />
      </svg>

      {/* Drawn border + registration marks */}
      <div className="pointer-events-none absolute inset-3 border border-accent-rule/25" />
      {(['left-3 top-3', 'right-3 top-3', 'left-3 bottom-3', 'right-3 bottom-3'] as const).map((pos) => (
        <span
          key={pos}
          aria-hidden
          className={`pointer-events-none absolute ${pos} h-3 w-3 border border-accent/40`}
        />
      ))}

      {children}

      {/* Title block */}
      <dl className="pointer-events-none absolute bottom-3 right-3 hidden border border-accent-rule/30 bg-surface-ink-deep/80 md:block">
        <div className="flex divide-x divide-accent-rule/25">
          {[
            ['SHEET', TITLE_BLOCK.sheet],
            ['SCALE', TITLE_BLOCK.scale],
            ['DRAWN', TITLE_BLOCK.drawnBy],
            ['REV', TITLE_BLOCK.revision.replace('REV. ', '')],
          ].map(([k, v]) => (
            <div key={k} className="px-3 py-2">
              <dt className="font-mono text-label tracking-[0.2em] text-text-on-ink-muted/40">{k}</dt>
              <dd className="mt-0.5 font-mono text-label tracking-[0.15em] text-accent">{v}</dd>
            </div>
          ))}
        </div>
        <div className="border-t border-accent-rule/25 px-3 py-1.5 text-right font-mono text-label tracking-[0.3em] text-text-on-ink-muted/55">
          {TITLE_BLOCK.title}
        </div>
      </dl>
    </div>
  )
}

/*
  Instrument line-art. Each domain gets a distinct geometric form —
  blueprints are line drawings, so the tools are drawn the same way
  rather than being icons dropped onto the sheet.
*/
const GLYPHS: Record<Glyph, ReactNode> = {
  // Optics — a lens barrel and focal cone.
  lens: (
    <>
      <circle cx="30" cy="30" r="17" />
      <circle cx="30" cy="30" r="8" />
      <path d="M30 4v8M30 48v8M4 30h8M48 30h8" />
      <path d="M47 30 60 21v18Z" />
    </>
  ),
  // Services — stacked layers with a spine.
  stack: (
    <>
      <rect x="8" y="10" width="44" height="10" />
      <rect x="8" y="25" width="44" height="10" />
      <rect x="8" y="40" width="44" height="10" />
      <path d="M16 20v5M16 35v5M44 20v5M44 35v5" />
    </>
  ),
  // Interfaces — a framed viewport with a rule.
  frame: (
    <>
      <rect x="6" y="10" width="48" height="36" />
      <path d="M6 20h48" />
      <circle cx="12" cy="15" r="1.6" />
      <circle cx="18" cy="15" r="1.6" />
      <path d="M14 28h20M14 34h32M14 40h12" />
    </>
  ),
  // Boundaries — a shackle over a body.
  lock: (
    <>
      <rect x="14" y="26" width="32" height="24" />
      <path d="M21 26v-7a9 9 0 0 1 18 0v7" />
      <circle cx="30" cy="36" r="3" />
      <path d="M30 39v6" />
    </>
  ),
  // On-device — a handset with a sensor line.
  device: (
    <>
      <rect x="18" y="6" width="24" height="48" rx="3" />
      <path d="M18 14h24M18 46h24" />
      <path d="M26 10h8" />
      <circle cx="30" cy="50" r="1.8" />
    </>
  ),
  // Delivery — a valve on a pipe run.
  valve: (
    <>
      <path d="M4 30h16M40 30h16" />
      <path d="M20 18h20v24H20Z" />
      <circle cx="30" cy="30" r="6" />
      <path d="M30 12v6M24 12h12" />
    </>
  ),
}

export function BlueprintGlyph({ glyph, size = 60 }: { glyph: Glyph; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {GLYPHS[glyph]}
    </svg>
  )
}
