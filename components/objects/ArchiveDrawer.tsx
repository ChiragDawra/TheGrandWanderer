'use client'
import type { ReactNode } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/*
  Archive drawer. Bible 06-Component-Library, and the interaction named
  in 05-Interaction-System: "Pull archive drawer."

  A card-catalog drawer front — label plate, accession number, and a
  machined pull. Activating it slides the front down and opens the
  contents in place, so the cabinet reorganises around the open file
  rather than the file floating above it in a modal.

  Implemented as a real <button> controlling a region rather than a
  click-handler on a div, so it is keyboard-operable and announces its
  state. The open/close size change uses a grid-rows trick instead of
  animating height, which keeps it off the layout-thrash path while
  still allowing content of unknown height.
*/

interface Props {
  num: string
  name: string
  sub: string
  tag: string
  accession: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}

export default function ArchiveDrawer({
  num, name, sub, tag, accession, open, onToggle, children,
}: Props) {
  const reduced = useReducedMotion()
  const panelId = `drawer-panel-${num}`
  const frontId = `drawer-front-${num}`

  return (
    <div className="border-b border-edge-on-ink/60 last:border-b-0">
      {/* ── Drawer front ───────────────────────────────────────── */}
      <h3>
        <button
          id={frontId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="
            group flex w-full items-center gap-5 px-5 py-6 text-left
            transition-colors duration-200
            hover:bg-accent/[0.04] focus-visible:bg-accent/[0.06] md:px-8
          "
        >
          {/* Accession plate */}
          <span className="hidden shrink-0 border border-accent-rule/35 px-2.5 py-1 font-mono text-label tracking-[0.2em] text-accent-rule/80 sm:block">
            {accession}
          </span>

          <span className="shrink-0 font-mono text-label tracking-[0.3em] text-accent">
            {num}
          </span>

          <span className="min-w-0 flex-1">
            <span className="block truncate font-display text-title font-bold leading-none text-text-on-ink">
              {name}
            </span>
            <span className="mt-1 block truncate font-mono text-label tracking-[0.2em] text-text-on-ink-muted/55">
              {sub.toUpperCase()}
            </span>
          </span>

          <span className="hidden shrink-0 font-mono text-label tracking-[0.2em] text-text-on-ink-muted/45 lg:block">
            {tag}
          </span>

          {/* Pull — slides down on hover, as if gripped */}
          <span
            aria-hidden
            className={`
              relative flex h-9 w-9 shrink-0 items-center justify-center
              border border-accent-rule/40
              transition-transform duration-300
              ${open ? 'translate-y-1 bg-accent/10' : 'group-hover:translate-y-0.5'}
            `}
          >
            <span className="block h-px w-4 bg-accent" />
            <span
              className={`
                absolute block h-4 w-px bg-accent transition-opacity duration-200
                ${open ? 'opacity-0' : 'opacity-100'}
              `}
            />
          </span>
        </button>
      </h3>

      {/* ── Contents ───────────────────────────────────────────── */}
      {/*
        `hidden` would be the obvious way to close this, but it sets
        display:none, which cancels the transition entirely. Collapsing
        with grid-rows alone is no good either: content inside a 0fr row
        is still focusable and still read by screen readers, so tabbing
        would land inside a shut drawer.

        visibility:hidden solves both — it animates fine and it removes
        the subtree from the tab order and the accessibility tree.
      */}
      <div
        id={panelId}
        role="region"
        aria-labelledby={frontId}
        className={`
          grid
          ${reduced ? '' : 'transition-[grid-template-rows] duration-500 ease-out'}
          ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}
        `}
      >
        <div className={`overflow-hidden ${open ? 'visible' : 'invisible'}`}>
          <div className="px-5 pb-8 md:px-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
