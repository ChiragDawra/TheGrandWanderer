'use client'
import { useRef } from 'react'
import { motion, useTransform, useMotionValueEvent } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { usePointerVector } from '@/hooks/usePointerVector'
import { ease, duration } from '@/lib/motion/tokens'

/*
  Compass rose. Bible 06-Component-Library.

  Motion: "compass rotate" — it comes in spinning and settles to true
  north rather than fading in. Only the rose turns; the ring, ticks and
  cardinal letters stay fixed, so north is a real position on the dial
  and the needle arrives at it.

  With `track`, the settled needle then follows the pointer: it reads
  the same vector the avatar does, so the figure and the needle agree
  about where you are rather than each guessing. It is a real compass
  bearing — atan2 of the pointer's direction from centre — and it
  returns to north when the pointer leaves, because the hook recentres.

  Under reduced motion it renders already pointing north, and stays.
*/

interface Props {
  size?: number
  /** Turns before settling. */
  turns?: number
  delay?: number
  /** Needle follows the pointer once it has settled. */
  track?: boolean
  className?: string
}

export default function Compass({
  size = 120,
  turns = 1.5,
  delay = 0,
  track = false,
  className,
}: Props) {
  const reduced = useReducedMotion()
  const pointer = usePointerVector()

  /*
    Bearing, in degrees clockwise from north. The rose's own north is
    up, and atan2(x, -y) measures from up rather than from the +x axis,
    which is the convention that puts 0° at N without a fudge term.
  */
  const bearing = useTransform<number, number>(
    [pointer.x, pointer.y],
    ([px, py]) => (Math.atan2(px, -py) * 180) / Math.PI,
  )

  /*
    Live bearing readout, written straight to the DOM.

    Deliberately not React state: this changes every frame the pointer
    moves, and putting it through setState would re-render the whole
    dial — 36 ticks, four cardinals and two rose groups — sixty times
    a second to update three characters. The subscription writes
    textContent instead, so nothing above it re-renders at all.
  */
  const readoutRef = useRef<SVGTextElement>(null)
  useMotionValueEvent(bearing, 'change', (deg) => {
    const el = readoutRef.current
    if (!el) return
    const norm = Math.round(((deg % 360) + 360) % 360)
    el.textContent = `${String(norm).padStart(3, '0')}°`
  })

  const showReadout = track && !reduced

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`group ${className ?? ''}`}
      role="img"
      aria-label={
        track
          ? 'Compass rose; the needle follows the pointer'
          : 'Compass rose pointing north'
      }
    >
      {/* Fixed dial ---------------------------------------------- */}
      <circle cx="50" cy="50" r="48" fill="none" stroke="rgb(var(--c-rule) / 0.45)" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="rgb(var(--c-rule) / 0.25)" strokeWidth="0.5" />

      {/* Degree ticks — long on the cardinals */}
      {Array.from({ length: 36 }).map((_, i) => {
        const cardinal = i % 9 === 0
        return (
          <line
            key={i}
            x1="50" y1={cardinal ? 3 : 5}
            x2="50" y2={cardinal ? 10 : 8}
            stroke="rgb(var(--c-rule) / 0.5)"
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
          fill={l === 'N' ? 'rgb(var(--c-accent))' : 'rgb(var(--c-rule) / 0.55)'}
          style={{ fontFamily: 'var(--font-mono), monospace' }}
        >
          {l}
        </text>
      ))}

      {/*
        Rotating rose ---------------------------------------------

        Two nested groups rather than one, because there are two
        independent rotations and they must not fight over a single
        transform: the outer one is the entry — spinning in and
        settling to north — and the inner one is the live bearing.
        Nesting composes them; sharing one `rotate` would mean the
        settle animation and the pointer spring writing the same
        property, and whichever ran last would win.

        Both need `transformBox: view-box` with an explicit origin at
        the dial's centre. `originX/originY` alone resolves against the
        group's own bounding box, and the rose is not centred in its
        own bbox — the north point is longer than the south one. So the
        needle was pivoting about the centroid of the star rather than
        the centre of the dial, and visibly wandered off the pin as it
        turned. 50 50 is the pin.
      */}
      <motion.g
        style={{ transformBox: 'view-box', transformOrigin: '50px 50px' }}
        initial={reduced ? false : { rotate: -360 * turns }}
        animate={{ rotate: 0 }}
        transition={{ duration: duration.slow * 2.4, delay, ease: ease.standard }}
      >
        <motion.g
          style={{
            transformBox: 'view-box',
            transformOrigin: '50px 50px',
            rotate: track && !reduced ? bearing : 0,
          }}
        >
          {/* Diagonal rose, recessed */}
          <path
            d="M50 18 L56 44 L82 50 L56 56 L50 82 L44 56 L18 50 L44 44 Z"
            transform="rotate(45 50 50)"
            fill="rgb(var(--c-rule) / 0.18)"
          />
          {/* Primary rose — north half solid, south half hollow */}
          <path d="M50 10 L57 43 L50 50 L43 43 Z" fill="rgb(var(--c-accent))" />
          <path d="M50 90 L57 57 L50 50 L43 57 Z" fill="rgb(var(--c-rule) / 0.4)" />
          <path d="M90 50 L57 57 L50 50 L57 43 Z" fill="rgb(var(--c-rule) / 0.55)" />
          <path d="M10 50 L43 43 L50 50 L43 57 Z" fill="rgb(var(--c-rule) / 0.55)" />
          <circle cx="50" cy="50" r="2.4" fill="rgb(var(--c-accent))" />
        </motion.g>
      </motion.g>

      {/* Bearing readout, in the dial's lower half where the rose is thin */}
      {showReadout && (
        <text
          ref={readoutRef}
          x="50" y="70"
          textAnchor="middle"
          fontSize="6.5"
          letterSpacing="1"
          fill="rgb(var(--c-fg-muted))"
          style={{ fontFamily: 'var(--font-mono), monospace' }}
        >
          000&deg;
        </text>
      )}
    </svg>
  )
}
