'use client'
import { useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import Chapter from '@/components/chapters/Chapter'
import Compass from '@/components/objects/Compass'
import CoordinateMarker from '@/components/objects/CoordinateMarker'
import { useSceneProgress } from '@/hooks/useSceneProgress'
import { useViewport } from '@/hooks/useViewport'
import { WAYPOINTS, routePath } from '@/content/chapters/expedition'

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

  Surface: paper. A chart is printed on paper, and the wave below is
  drawn in the same brass line as the route above it, so the sea and
  the survey read as one document rather than two layers.
  ───────────────────────────────────────────────────────────────
*/
export default function ExpeditionMap() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const progress = useSceneProgress(sceneRef, ['start start', 'end end'])
  const { narrow, reduced, mounted } = useViewport()
  const [active, setActive] = useState<string | null>(null)

  const isNarrow = narrow && mounted

  // Route inks itself over the first 70% of the scene, so the last
  // stretch is dwell time on the completed map rather than more motion.
  const draw  = useTransform(progress, [0.05, 0.75], [0, 1])
  const scale = useTransform(progress, [0, 1], [1, 1.06])

  return (
    <Chapter
      id="expedition"
      surface="paper"
      ariaLabel="Expedition map"
      /* h-svh here rather than only via `pinned`, so the unpinned
         reduced-motion form is still one screen of chart. */
      className="flex h-svh flex-col overflow-hidden"
      scene={{
        ref: sceneRef,
        /*
          Shorter on a phone, not absent. The traverse used to branch
          on `reduced`, which answers a different question entirely —
          a phone with motion enabled got the full desktop 260vh, so
          the map held the screen for two and a half viewports of
          thumb-scrolling. The pin is the chapter; the length is the
          thing that needed to change.
        */
        height: isNarrow ? '180vh' : '260vh',
        pinned: !reduced,
      }}
    >
      <header className="relative z-30 flex items-start justify-between gap-8">
        <span className="font-mono text-label tracking-[0.35em] text-accent">
          03 &mdash; EXPEDITION MAP
        </span>
        <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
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
          className="absolute inset-0 z-[1] h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={(i + 1) * 10} y1="0" x2={(i + 1) * 10} y2="100"
              stroke="rgb(var(--c-rule) / 0.18)"
              strokeWidth="0.15"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0" y1={(i + 1) * 10} x2="100" y2={(i + 1) * 10}
              stroke="rgb(var(--c-rule) / 0.18)"
              strokeWidth="0.15"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        {/* The route */}
        <svg
          className="absolute inset-0 z-[2] h-full w-full"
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
            d={routePath(isNarrow)}
            fill="none"
            stroke="rgb(var(--c-accent) / 0.30)"
            strokeWidth="1"
            strokeDasharray="2 3"
            vectorEffect="non-scaling-stroke"
          />
          <motion.path
            d={routePath(isNarrow)}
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
            narrow={isNarrow}
            active={active === w.num}
            onEnter={() => setActive(w.num)}
            onLeave={() => setActive(null)}
          />
        ))}

        {/* Compass, bottom-left of the plane */}
        <div className="pointer-events-none absolute bottom-0 left-0 z-[3] hidden opacity-55 md:block">
          <Compass size={96} turns={1} />
        </div>
      </motion.div>

      {/* ── Legend ──────────────────────────────────────────── */}
      <footer className="relative z-30 flex items-end justify-between gap-6 border-t border-rule/30 pt-5">
        <div className="flex items-center gap-3">
          <span className="block h-px w-16 bg-accent" aria-hidden />
          <span className="font-mono text-label tracking-[0.25em] text-fg-muted/80">
            SURVEYED ROUTE
          </span>
        </div>
        <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
          {reduced ? 'FULL ROUTE SHOWN' : 'SCROLL TO SURVEY'}
        </span>
      </footer>
    </Chapter>
  )
}

/* ── A single surveyed point ─────────────────────────────────── */

function Waypoint({
  waypoint: w,
  index,
  progress,
  reduced,
  narrow,
  active,
  onEnter,
  onLeave,
}: {
  waypoint: (typeof WAYPOINTS)[number]
  index: number
  progress: ReturnType<typeof useTransform<number, number>>
  reduced: boolean
  narrow: boolean
  active: boolean
  onEnter: () => void
  onLeave: () => void
}) {
  // Each point surveys in as the route reaches it.
  const at = index / WAYPOINTS.length
  const opacity = useTransform(progress, [at, at + 0.12], [0, 1])

  const x = narrow ? w.xNarrow : w.x
  const y = narrow ? w.yNarrow : w.y

  /*
    The route connects true coordinates, so the marker's crosshair —
    not the card's centre — has to sit on the coordinate, or the line
    terminates in empty space beside each point. The marker is 26px,
    hence the 13px back-off. Every card then hangs down-right off that
    anchor; the coordinates are spaced so none of them needs to flip
    sides to fit, which is a property of the data, not of this file.

    z-index is the fix for the collision this chapter used to have.
    Every waypoint was `z-10`, identically, so stacking fell back to
    DOM order — an open description painted underneath whichever
    marker happened to come later in the list. The surveyed point is
    raised above its neighbours now, so whatever is open is on top.
  */
  return (
    <motion.div
      className={`absolute ${active ? 'z-20' : 'z-10'}`}
      style={{
        left: `${x}%`,
        top:  `${y}%`,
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
        /* 220px is what the 24% coordinate step affords — a step is
           ~310px of plane, so anything under that clears its
           neighbour. 200 was cheap enough to wrap the tag line. */
        className="group relative block w-[min(56vw,220px)] cursor-none rounded-sm p-1"
      >
        <CoordinateMarker lat={w.lat} lon={w.lon} label={w.name} active={active} />

        {/*
          On a phone the card sets one step down the type scale.

          There, and only there, the waypoints have to clear each other
          vertically — the plane is ~342px wide and a card is most of
          it, so no horizontal arrangement separates them. Four cards
          at desktop height do not fit in the vertical room available,
          and the title is where the height is: `text-title` runs to
          two lines at that width. `text-lead` costs about 30px a card,
          which is the difference between the set fitting and not.
        */}
        <div className="mt-2 border-l border-accent/45 pl-3">
          <div className="font-mono text-label tracking-[0.25em] text-accent">
            {w.num} &middot; {w.tag}
          </div>
          <h3
            className={`mt-1 font-display font-bold leading-none text-fg ${
              narrow ? 'text-lead' : 'text-title'
            }`}
          >
            {w.name}
          </h3>
          <p className="mt-1 font-mono text-label tracking-[0.15em] text-fg-muted/80">
            {w.sub.toUpperCase()}
          </p>
        </div>

        {/*
          Detail for the surveyed point, as an overlay rather than in
          flow.

          It used to expand inside the card, which meant an open
          description grew downward into whatever waypoint sat below —
          and the vertical gaps here are proportional, so on any
          viewport under ~850px tall there was nothing below to grow
          into but a neighbour. Absolute takes it out of layout
          entirely: opening one can never move another. It carries its
          own plate because it is now expected to cover things, and it
          has to stay readable when it does.
        */}
        <div
          className={`
            absolute left-0 right-0 top-full z-10 mt-1
            border border-edge bg-bg/95 p-3 shadow-lg backdrop-blur-sm
            transition-all duration-300
            ${active
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none -translate-y-1 opacity-0'}
          `}
        >
          <p className="font-sans text-caption leading-relaxed text-fg-muted">
            {w.desc}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
            {w.stack.map((s) => (
              <li
                key={s}
                className="font-mono text-label tracking-[0.15em] text-rule"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </motion.div>
  )
}
