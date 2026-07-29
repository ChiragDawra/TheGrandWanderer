'use client'
import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { ease, duration } from '@/lib/motion/tokens'

/*
  Compass rose. Bible 06-Component-Library.

  Motion: "compass rotate" — it comes in spinning and settles to true
  north rather than fading in. Only the rose turns; the ring, ticks and
  cardinal letters stay fixed, so north is a real position on the dial
  and the needle arrives at it.

  Under reduced motion it renders already pointing north.
*/

interface Props {
  size?: number
  /** Turns before settling. */
  turns?: number
  delay?: number
  className?: string
}

export default function Compass({ size = 120, turns = 1.5, delay = 0, className }: Props) {
  const reduced = useReducedMotion()

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Compass rose pointing north"
    >
      {/* Fixed dial ---------------------------------------------- */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="rgb(var(--c-accent-rule) / 0.45)" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="rgb(var(--c-accent-rule) / 0.25)" strokeWidth="0.5" />

      {/* Degree ticks — long on the cardinals */}
      {Array.from({ length: 36 }).map((_, i) => {
        const cardinal = i % 9 === 0
        return (
          <line
            key={i}
            x1="50" y1={cardinal ? 3 : 5}
            x2="50" y2={cardinal ? 10 : 8}
            stroke="rgb(var(--c-accent-rule) / 0.5)"
            strokeWidth={cardinal ? 0.9 : 0.4}
            transform={`rotate(${i * 10} 50 50)`}
          />
        )
      })}

      {/* Cardinal letters */}
      {[
        { l: 'N', x: 50, y: 20 },
        { l: 'E', x: 80, y: 52 },
        { l: 'S', x: 50, y: 84 },
        { l: 'W', x: 20, y: 52 },
      ].map(({ l, x, y }) => (
        <text
          key={l}
          x={x} y={y}
          textAnchor="middle"
          fontSize="7"
          letterSpacing="0.5"
          fill={l === 'N' ? 'rgb(var(--c-accent))' : 'rgb(var(--c-accent-rule) / 0.55)'}
          style={{ fontFamily: 'var(--font-mono), monospace' }}
        >
          {l}
        </text>
      ))}

      {/* Rotating rose -------------------------------------------- */}
      <motion.g
        style={{ originX: '50px', originY: '50px' }}
        initial={reduced ? false : { rotate: -360 * turns }}
        animate={{ rotate: 0 }}
        transition={{ duration: duration.slow * 2.4, delay, ease: ease.standard }}
      >
        {/* Diagonal rose, recessed */}
        <path
          d="M50 18 L56 44 L82 50 L56 56 L50 82 L44 56 L18 50 L44 44 Z"
          transform="rotate(45 50 50)"
          fill="rgb(var(--c-accent-rule) / 0.18)"
        />
        {/* Primary rose — north half solid, south half hollow */}
        <path d="M50 10 L57 43 L50 50 L43 43 Z" fill="rgb(var(--c-accent))" />
        <path d="M50 90 L57 57 L50 50 L43 57 Z" fill="rgb(var(--c-accent-rule) / 0.4)" />
        <path d="M90 50 L57 57 L50 50 L57 43 Z" fill="rgb(var(--c-accent-rule) / 0.55)" />
        <path d="M10 50 L43 43 L50 50 L43 57 Z" fill="rgb(var(--c-accent-rule) / 0.55)" />
        <circle cx="50" cy="50" r="2.4" fill="rgb(var(--c-accent))" />
      </motion.g>
    </svg>
  )
}
