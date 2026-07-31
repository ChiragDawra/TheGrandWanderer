'use client'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Chapter from '@/components/chapters/Chapter'
import Compass from '@/components/objects/Compass'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { inkReveal } from '@/lib/motion/primitives'
import { ease, duration } from '@/lib/motion/tokens'
import { IDENTITY, DISCIPLINES } from '@/content/chapters/arrival'

/*
  ── 01 ARRIVAL ─────────────────────────────────────────────────
  Composition archetype: TITLE PLATE.

  Type-led and deliberately asymmetric — the name breaks left out of
  the measure while the compass anchors the right, so the page reads
  as a printed plate rather than a centred hero with buttons under it.
  There is no card, no grid and no CTA pair here; the only object is
  the compass, and the only action is to keep going.

  Motion signature: compass rotate settling to true north, then the
  name develops in place via ink reveal. Nothing slides in.

  Surface: paper. The plate is printed matter, so it is ink on cream
  and always was in the design language — the rebuild put it on
  ink-900 and lost that. It opens the cream/ink alternation that runs
  the length of the page.
  ───────────────────────────────────────────────────────────────
*/
export default function Arrival() {
  const reduced = useReducedMotion()
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    if (reduced) return
    const id = setInterval(
      () => setRoleIdx((i) => (i + 1) % IDENTITY.roles.length),
      3600,
    )
    return () => clearInterval(id)
  }, [reduced])

  return (
    <Chapter
      id="arrival"
      surface="paper"
      ariaLabel="Arrival"
      className="min-h-svh overflow-hidden"
    >
      {/* Plate rule — a printed border, inset from the trim */}
      <div className="pointer-events-none absolute inset-4 border border-rule/30 md:inset-8" />

      <div className="relative flex min-h-[calc(100svh-2*var(--s-chapter-y))] flex-col justify-between">
        {/* ── Head ─────────────────────────────────────────────── */}
        <header className="flex items-start justify-between gap-8">
          <span className="font-mono text-label tracking-[0.35em] text-accent">
            01 &mdash; ARRIVAL
          </span>
          <span className="text-right font-mono text-label leading-relaxed tracking-[0.2em] text-fg-muted/70">
            <span className="block">{IDENTITY.lat}</span>
            <span className="block">{IDENTITY.lon}</span>
          </span>
        </header>

        {/* ── Plate ────────────────────────────────────────────── */}
        <div className="relative flex flex-1 items-center py-16">
          {/*
            The name sits on the same left edge as everything else on
            the plate — the eyebrow, the role, the tagline, the
            disciplines row.

            It used to be pulled out past that edge with `-ml-[2vw]`,
            on the reasoning that breaking the measure was the
            composition. On a wide screen 2vw is ~40px, which was
            enough to put the headline outside the printed plate rule
            while every other line stayed inside it — so it read as a
            misalignment rather than as a deliberate break.
          */}
          <motion.h1
            initial="hidden"
            animate="visible"
            className="relative z-10 font-display font-bold leading-[0.82] text-fg"
            style={{ fontSize: 'var(--t-hero)' }}
          >
            <motion.span
              variants={inkReveal({ delay: 0.35, reduced })}
              className="block"
            >
              {IDENTITY.given}
            </motion.span>
            <motion.span
              variants={inkReveal({ delay: 0.6, reduced })}
              className="block text-accent"
            >
              {IDENTITY.family}.
            </motion.span>
          </motion.h1>

          {/*
            Compass — the plate's only object, and the one thing here
            that answers the cursor: the needle takes a real bearing
            off the pointer and settles back to north when it stops.

            It lives in the right column, absolutely positioned, which
            is the whole reason the footer is the size it is. It spent
            a version down in the footer row instead, where a dial big
            enough to read its own ticks pushed the bottom of the page
            out of proportion with the rest of the plate.
          */}
          <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 opacity-80 md:block">
            <Compass size={210} delay={0.2} track />
          </div>
        </div>

        {/* ── Foot ─────────────────────────────────────────────── */}
        <footer className="flex flex-col gap-8">
          {/* Role, on a rule */}
          <div className="flex items-center gap-4">
            <span className="h-px w-10 bg-accent" aria-hidden />
            {/*
              Mask must clear the full line box of text-lead, or the
              role gets clipped as it slides through.

              Sized in `em` off the type itself rather than in a fixed
              `h-9`. text-lead is a clamp that runs to 22px, so a 36px
              mask fits at the small end of the scale and cuts the
              descenders off at the large end — which is exactly what
              it was doing on a wide screen.
            */}
            <div className="h-[1.6em] overflow-hidden text-lead">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roleIdx}
                  className="block font-sans text-lead leading-[1.6] text-accent"
                  initial={reduced ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  exit={reduced ? undefined : { y: '-110%' }}
                  transition={{ duration: duration.quick, ease: ease.standard }}
                >
                  {IDENTITY.roles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={inkReveal({ delay: 1.1, reduced })}
            className="max-w-xl font-sans text-lead leading-relaxed text-fg-muted"
          >
            {IDENTITY.tagline}
          </motion.p>

          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-rule/30 pt-6">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {DISCIPLINES.map((d, i) => (
                <li
                  key={d}
                  className="font-mono text-label tracking-[0.25em] text-fg-muted/75"
                >
                  {String(i + 1).padStart(2, '0')} {d.toUpperCase()}
                </li>
              ))}
            </ul>
            <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
              {IDENTITY.base} &middot; {IDENTITY.reach}
            </span>
          </div>
        </footer>
      </div>
    </Chapter>
  )
}
