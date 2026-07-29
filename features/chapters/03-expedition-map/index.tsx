'use client'
import { useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import Compass from '@/components/objects/Compass'
import CoordinateMarker from '@/components/objects/CoordinateMarker'
import { useSceneProgress } from '@/hooks/useSceneProgress'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { WAYPOINTS, ROUTE_PATH } from '@/content/chapters/expedition'

/*
  ── 03 EXPEDITION MAP ──────────────────────────────────────────
  Composition archetype: SPATIAL PLANE.

  This is the one chapter with no flow layout at all. Every waypoint
  is placed by its coordinate on the plane, not by document order, so
  the arrangement carries meaning that a grid could not: the route is
  the sequence, and the projects are places on it.

  Motion signature: map expand + route draw. The plane scales up very
  slightly while the dashed route inks itself between waypoints, each
  of which surveys in as the line reaches it.

  Under reduced motion the map renders complete and static — fully
  drawn route, all waypoints surveyed, no pinning.
  ───────────────────────────────────────────────────────────────
*/
export default function ExpeditionMap() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const progress = useSceneProgress(sceneRef, ['start start', 'end end'])
  const reduced  = useReducedMotion()
  const [active, setActive] = useState<string | null>(null)

  // Route inks itself over the first 70% of the scene, so the last
  // stretch is dwell time on the completed map rather than more motion.
  const draw  = useTransform(progress, [0.05, 0.75], [0, 1])
  const scale = useTransform(progress, [0, 1], [1, 1.06])

  return (
    <div
      ref={sceneRef}
      id="expedition"
      className="relative"
      // Static height under reduced motion: nothing to scrub through.
      style={{ height: reduced ? 'auto' : '260vh' }}
    >
      <section
        className={`
          ${reduced ? 'relative' : 'sticky top-0'}
          flex h-screen w-full flex-col overflow-hidden
          bg-surface-navy-deep px-chapter-x py-chapter-y
        `}
        data-cursor="light"
        aria-label="Expedition map"
      >
        <header className="relative z-20 flex items-start justify-between gap-8">
          <span className="font-mono text-label tracking-[0.35em] text-accent">
            03 &mdash; EXPEDITION MAP
          </span>
          <span className="font-mono text-label tracking-[0.25em] text-text-on-ink-muted/45">
            FOUR WAYPOINTS &middot; ONE ROUTE
          </span>
        </header>

        {/* ── The plane ───────────────────────────────────────── */}
        <motion.div
          className="relative flex-1"
          style={reduced ? undefined : { scale }}
        >
          {/* Graticule */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`v${i}`}
                x1={(i + 1) * 10} y1="0" x2={(i + 1) * 10} y2="100"
                stroke="rgb(var(--c-accent-rule) / 0.10)"
                strokeWidth="0.15"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line
                key={`h${i}`}
                x1="0" y1={(i + 1) * 10} x2="100" y2={(i + 1) * 10}
                stroke="rgb(var(--c-accent-rule) / 0.10)"
                strokeWidth="0.15"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          {/* The route */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {/*
              Two paths, and the difference between them carries meaning:
              the dashed one is the planned route, the solid one is the
              stretch that has actually been surveyed.

              The solid path must NOT set strokeDasharray — `pathLength`
              is implemented via stroke-dasharray/dashoffset, so any dash
              pattern here is overwritten by the draw animation and the
              line silently renders solid anyway. Keeping it undashed
              makes that explicit rather than accidental.
            */}
            <path
              d={ROUTE_PATH}
              fill="none"
              stroke="rgb(var(--c-accent) / 0.18)"
              strokeWidth="1"
              strokeDasharray="2 3"
              vectorEffect="non-scaling-stroke"
            />
            <motion.path
              d={ROUTE_PATH}
              fill="none"
              stroke="rgb(var(--c-accent))"
              strokeWidth="1.2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              style={reduced ? { pathLength: 1 } : { pathLength: draw }}
            />
          </svg>

          {/* Waypoints — positioned by coordinate, not by order */}
          {WAYPOINTS.map((w, i) => (
            <Waypoint
              key={w.num}
              waypoint={w}
              index={i}
              progress={draw}
              reduced={reduced}
              active={active === w.num}
              onEnter={() => setActive(w.num)}
              onLeave={() => setActive(null)}
            />
          ))}

          {/* Compass, bottom-left of the plane */}
          <div className="pointer-events-none absolute bottom-0 left-0 hidden opacity-55 md:block">
            <Compass size={96} turns={1} />
          </div>
        </motion.div>

        {/* ── Legend ──────────────────────────────────────────── */}
        <footer className="relative z-20 flex items-end justify-between gap-6 border-t border-accent-rule/15 pt-5">
          <div className="flex items-center gap-3">
            <span className="block h-px w-16 bg-accent" aria-hidden />
            <span className="font-mono text-label tracking-[0.25em] text-text-on-ink-muted/50">
              SURVEYED ROUTE
            </span>
          </div>
          <span className="font-mono text-label tracking-[0.25em] text-text-on-ink-muted/45">
            {reduced ? 'FULL ROUTE SHOWN' : 'SCROLL TO SURVEY'}
          </span>
        </footer>
      </section>
    </div>
  )
}

/* ── A single surveyed point ─────────────────────────────────── */

function Waypoint({
  waypoint: w,
  index,
  progress,
  reduced,
  active,
  onEnter,
  onLeave,
}: {
  waypoint: (typeof WAYPOINTS)[number]
  index: number
  progress: ReturnType<typeof useTransform<number, number>>
  reduced: boolean
  active: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  // Each point surveys in as the route reaches it.
  const at = index / WAYPOINTS.length
  const opacity = useTransform(progress, [at, at + 0.12], [0, 1])

  // The route connects true coordinates, so the marker's crosshair —
  // not the card's centre — has to sit on the coordinate, or the line
  // terminates in empty space beside each point. The marker is 26px,
  // hence the 13px back-off. Everything else hangs down-right off that
  // anchor, which is why the authored x values stay clear of the right
  // edge: the card needs room to flow rather than flip.
  return (
    <motion.div
      className="absolute z-10"
      style={{
        left: `${w.x}%`,
        top:  `${w.y}%`,
        transform: 'translate(-13px, -13px)',
        opacity: reduced ? 1 : opacity,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    >
      <article
        tabIndex={0}
        aria-label={`${w.name}. ${w.sub}. ${w.desc}`}
        className="group block w-[min(74vw,270px)] cursor-none rounded-sm p-1"
      >
        <CoordinateMarker lat={w.lat} lon={w.lon} label={w.name} active={active} />

        <div className="mt-2 border-l border-accent/35 pl-3">
          <div className="font-mono text-label tracking-[0.25em] text-accent/70">
            {w.num} &middot; {w.tag}
          </div>
          <h3 className="mt-1 font-display text-title font-bold leading-none text-text-on-ink">
            {w.name}
          </h3>
          <p className="mt-1 font-mono text-label tracking-[0.15em] text-text-on-ink-muted/55">
            {w.sub.toUpperCase()}
          </p>

          {/* Detail opens only for the surveyed point */}
          <div
            className={`
              grid transition-all duration-300
              ${active ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}
            `}
          >
            <div className="overflow-hidden">
              <p className="font-sans text-caption leading-relaxed text-text-on-ink-muted/75">
                {w.desc}
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                {w.stack.map((s) => (
                  <li
                    key={s}
                    className="font-mono text-label tracking-[0.15em] text-accent-rule/70"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  )
}
