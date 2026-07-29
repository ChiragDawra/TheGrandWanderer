'use client'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { stampImpact } from '@/lib/motion/primitives'

/*
  Passport stamp. Bible 05-Interaction-System: "Stamp passport."

  Hover/focus lifts it off the page and reveals what it commemorates —
  the interaction states what the object is for, rather than decorating
  it. Focusable, so the note is reachable without a pointer.
*/

interface Props {
  code: string
  year: string
  note: string
  /** Fixed per stamp so placement is deterministic. */
  rotate: number
  delay?: number
}

export default function Stamp({ code, year, note, rotate, delay = 0 }: Props) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      variants={stampImpact({ delay, reduced })}
      className="group relative"
      style={{ rotate: `${rotate}deg` }}
      tabIndex={0}
      role="note"
      aria-label={`${code} ${year}. ${note}`}
    >
      <div
        className="
          border-2 border-dashed border-accent/55 px-3 py-2 text-center
          transition-transform duration-200
          group-hover:-translate-y-1 group-focus-visible:-translate-y-1
        "
      >
        <div className="font-mono text-label tracking-[0.3em] text-accent">{code}</div>
        <div className="mt-1 h-px w-full bg-accent/35" />
        <div className="mt-1 font-mono text-label text-accent/70">{year}</div>
      </div>

      {/* Reveal — what this stamp is for */}
      <div
        className="
          pointer-events-none absolute left-1/2 top-full z-20 mt-2 w-44 -translate-x-1/2
          border border-accent-rule/40 bg-surface-ink-deep px-3 py-2
          font-sans text-caption leading-snug text-text-on-ink-muted
          opacity-0 transition-opacity duration-200
          group-hover:opacity-100 group-focus-visible:opacity-100
        "
        style={{ rotate: `${-rotate}deg` }}
      >
        {note}
      </div>
    </motion.div>
  )
}
