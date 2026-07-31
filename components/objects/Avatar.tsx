'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { SplineScene } from '@/components/ui/splite'
import { Spotlight } from '@/components/ui/spotlight'
import { usePointerVector } from '@/hooks/usePointerVector'
import { useViewport } from '@/hooks/useViewport'

/*
  The bearer.

  A portrait that watches the cursor. Three layers at three depths —
  a brass plate behind, the figure, and a shadow it stands on — each
  moving by a different amount off the shared pointer vector. That
  difference is the whole effect: equal movement would read as one
  flat image sliding, so the plate lags the figure and the figure
  leads everything.

  ── The figure ───────────────────────────────────────────────
  A Spline scene, streamed from prod.spline.design. Three deliberate
  constraints around it:

  1. It only starts loading once the plate is near the viewport. The
     runtime is ~1MB and the scene is more on top; paying that on
     first paint for something below the fold would cost the arrival
     plate its whole reason for existing.

  2. `Silhouette` is the fallback, not a spinner. It shows while the
     scene streams, if the fetch fails, and permanently on reduced
     motion — where a live 3D canvas is the wrong answer regardless of
     how long it takes to arrive. So there is always a figure here.

  3. The pointer rig wraps the scene rather than being replaced by it.
     Spline scenes usually do their own cursor look-at, but the plate,
     the shadow and the compass all read the same vector, and letting
     the scene run its own would put the figure out of step with them.

  SCENE is currently Spline's demo robot — a placeholder, and it does
  not look like the bearer. Swap the URL for the published avatar
  scene; nothing else here changes.
*/

const SCENE = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode'

interface Props {
  /** `plate` fills a column full height; `compact` fits a 168×210 well. */
  variant: 'plate' | 'compact'
  className?: string
}

export default function Avatar({ variant, className }: Props) {
  const { x, y } = usePointerVector()
  const { reduced } = useViewport()

  const hostRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)

  const plate = variant === 'plate'

  /*
    One viewport of lead time. The scene needs a moment to stream, and
    starting when the plate is already on screen means watching the
    silhouette swap out mid-read.
  */
  useEffect(() => {
    if (reduced) return
    const el = hostRef.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        io.disconnect()
      },
      { rootMargin: '100% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduced])

  /*
    Travel, in px and degrees. The rotation is what makes it read as
    turning to look rather than sliding to follow — a head that only
    translates reads as a sticker being dragged.
  */
  const figureX = useTransform(x, [-1, 1], plate ? [-14, 14] : [-7, 7])
  const figureY = useTransform(y, [-1, 1], plate ? [-10, 10] : [-5, 5])
  const rotateY = useTransform(x, [-1, 1], [-9, 9])
  const rotateX = useTransform(y, [-1, 1], [6, -6])

  /* The plate lags, which is what puts it behind the figure. */
  const backX = useTransform(x, [-1, 1], [-5, 5])
  const backY = useTransform(y, [-1, 1], [-4, 4])

  /* Shadow slides opposite the lean, and shortens as the figure tips
     away from the floor — it is cast by the figure, so it cannot move
     with it. */
  const shadowX     = useTransform(x, [-1, 1], [10, -10])
  const shadowScale = useTransform(y, [-1, 1], [0.82, 1.05])

  return (
    <div
      ref={hostRef}
      className={`relative h-full w-full select-none [perspective:1200px] ${className ?? ''}`}
    >
      {/*
        Spotlight, under the figure and over the plate. It lights the
        area beneath the pointer, which is what stops a 3D figure from
        looking pasted onto flat paper — the plate reacts to where you
        are as well as the figure does.
      */}
      {plate && !reduced && <Spotlight size={280} className="z-[1]" />}

      {/* ── Plate ─────────────────────────────────────────────── */}
      <motion.div
        aria-hidden
        style={{ x: backX, y: backY }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 border border-rule/35" />
        {/* Survey ticks, in the chapter's drawn-instrument idiom */}
        {plate && (
          <>
            <span className="absolute left-0 top-8 block h-px w-4 bg-rule/45" />
            <span className="absolute left-0 top-1/2 block h-px w-6 bg-rule/45" />
            <span className="absolute bottom-8 left-0 block h-px w-4 bg-rule/45" />
            <span className="absolute right-0 top-8 block h-px w-4 bg-rule/45" />
            <span className="absolute right-0 top-1/2 block h-px w-6 bg-rule/45" />
            <span className="absolute bottom-8 right-0 block h-px w-4 bg-rule/45" />
          </>
        )}
        <div className="absolute inset-3 bg-accent-wash/15" />
      </motion.div>

      {/* ── Ground shadow ─────────────────────────────────────── */}
      <motion.span
        aria-hidden
        style={{ x: shadowX, scaleX: shadowScale }}
        className="absolute bottom-[8%] left-1/2 block h-3 w-1/2 -translate-x-1/2 rounded-[50%] bg-ink-800/20 blur-md"
      />

      {/* ── The figure ────────────────────────────────────────── */}
      <motion.div
        style={{ x: figureX, y: figureY, rotateY, rotateX }}
        /* Stops short of the bottom on the plate variant so the figure
           stands above its caption rather than through it. */
        className={`absolute inset-x-0 top-0 z-[2] flex items-end justify-center [transform-style:preserve-3d] ${
          plate ? 'bottom-10' : 'bottom-6'
        }`}
      >
        {near && !reduced ? (
          <SplineScene
            scene={SCENE}
            className="h-full w-full"
            fallback={<Silhouette />}
          />
        ) : (
          <Silhouette />
        )}
      </motion.div>

      {plate && (
        <span className="absolute bottom-3 left-0 right-0 text-center font-mono text-label tracking-[0.3em] text-fg-muted/70">
          THE BEARER
        </span>
      )}
    </div>
  )
}

/*
  Stand-in figure, drawn rather than photographed — same silhouette a
  Memoji bust occupies, in the site's line weight and palette, so a
  missing asset degrades to something deliberate.
*/
function Silhouette() {
  return (
    <svg
      viewBox="0 0 120 150"
      className="h-full w-full"
      role="img"
      aria-label="Chirag Dawra"
      preserveAspectRatio="xMidYMax meet"
    >
      {/* Shoulders */}
      <path
        d="M18 150 C 20 118, 40 104, 60 104 C 80 104, 100 118, 102 150 Z"
        fill="rgb(var(--c-navy-400) / 0.55)"
        stroke="rgb(var(--c-rule) / 0.7)"
        strokeWidth="1.2"
      />
      {/* Neck */}
      <path d="M52 96 h16 v14 h-16 Z" fill="rgb(var(--c-brass-200) / 0.75)" />
      {/* Head */}
      <ellipse
        cx="60" cy="62" rx="27" ry="32"
        fill="rgb(var(--c-brass-200) / 0.85)"
        stroke="rgb(var(--c-rule) / 0.7)"
        strokeWidth="1.2"
      />
      {/* Hair */}
      <path
        d="M33 56 C 34 30, 52 24, 60 24 C 70 24, 87 30, 87 56 C 82 44, 70 40, 58 42 C 46 44, 38 48, 33 56 Z"
        fill="rgb(var(--c-ink-700))"
      />
      {/* Glasses — the one detail that makes it read as a specific person */}
      <g fill="none" stroke="rgb(var(--c-ink-800) / 0.8)" strokeWidth="1.6">
        <circle cx="49" cy="64" r="9" />
        <circle cx="71" cy="64" r="9" />
        <path d="M58 64 h4" />
        <path d="M40 62 l-6 -2" />
        <path d="M80 62 l6 -2" />
      </g>
      {/* Collar */}
      <path
        d="M52 108 L60 120 L68 108"
        fill="none"
        stroke="rgb(var(--c-rule) / 0.7)"
        strokeWidth="1.2"
      />
    </svg>
  )
}
