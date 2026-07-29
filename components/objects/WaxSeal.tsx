'use client'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { stampImpact } from '@/lib/motion/primitives'

/*
  Wax seal. Bible 06-Component-Library.

  The scalloped rim is generated arithmetically rather than drawn, so
  the irregularity is deterministic — identical on server and client,
  no hydration mismatch and no shifting between renders.

  Uses the stampImpact primitive: it strikes the page rather than
  fading in, and lands slightly off-axis the way a pressed seal does.
*/

interface Props {
  /** One or two characters — a monogram. */
  monogram?: string
  size?: number
  delay?: number
  className?: string
}

/** Closed path with a gently uneven radius, like cooled wax. */
function scallopPath(points = 28, base = 44, wobble = 2.6): string {
  const pts = Array.from({ length: points }, (_, i) => {
    const angle = (i / points) * Math.PI * 2
    // Two out-of-phase harmonics keep it irregular without randomness.
    const r = base + Math.sin(i * 2.3) * wobble + Math.cos(i * 1.1) * (wobble * 0.5)
    return `${(50 + Math.cos(angle) * r).toFixed(2)} ${(50 + Math.sin(angle) * r).toFixed(2)}`
  })
  return `M ${pts.join(' L ')} Z`
}

export default function WaxSeal({ monogram = 'CD', size = 84, delay = 0, className }: Props) {
  const reduced = useReducedMotion()

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      variants={stampImpact({ delay, reduced })}
      role="img"
      aria-label={`Wax seal, monogram ${monogram}`}
    >
      {/* Wax body */}
      <path d={scallopPath()} fill="rgb(var(--c-accent-deep))" />
      {/* Pressed inner ring, catching light */}
      <circle cx="50" cy="50" r="33" fill="none" stroke="rgb(var(--c-accent) / 0.5)" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="29" fill="none" stroke="rgb(var(--c-ink-900) / 0.28)" strokeWidth="0.8" />
      {/* Monogram */}
      <text
        x="50" y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="26"
        fill="rgb(var(--c-paper-100) / 0.92)"
        style={{ fontFamily: 'var(--font-playfair), Georgia, serif', letterSpacing: '1px' }}
      >
        {monogram}
      </text>
    </motion.svg>
  )
}
