import type { Variants } from 'framer-motion'
import { ease, duration, distance, stagger } from './tokens'

/*
  ─── Shared motion vocabulary ───────────────────────────────────
  Bible 04-Motion-Language allows: paper unfold, page turn, drawer
  pull, compass rotate, stamp impact, ink reveal, map expand.
  It forbids: random fade-ups, bounce, excessive scaling.

  The old code had eight near-identical `opacity 0→1 + y 20→0`
  reveals across BentoTile, Build, Showcase, Travel and Connect,
  differing only in y-distance and delay. Those are exactly the
  "random fade-ups" the bible rules out. `inkReveal` replaces all
  of them with one sanctioned typography reveal.

  Every primitive takes `reduced`; when true it returns variants
  whose hidden and visible states are identical, so the element
  renders in its final form with nothing to animate. That is the
  gate the CSS `prefers-reduced-motion` block cannot provide,
  because it does not reach rAF-driven transforms.
  ───────────────────────────────────────────────────────────────
*/

interface Options {
  delay?: number
  reduced?: boolean
}

/** Settled state, used as both hidden and visible under reduced motion. */
const settled = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, clipPath: 'inset(0 0% 0 0)' }

const still: Variants = { hidden: settled, visible: settled }

/**
 * Ink reveal — type appears as ink bleeding into paper.
 * A left-to-right clip wipe with no translation: the words do not
 * slide in from anywhere, they develop in place.
 */
export function inkReveal({ delay = 0, reduced = false }: Options = {}): Variants {
  if (reduced) return still
  return {
    hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
    visible: {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      transition: { duration: duration.slow, delay, ease: ease.standard },
    },
  }
}

/**
 * Paper shift — a physical sheet settling into place.
 * Slight rotation so it reads as an object with weight rather than
 * a rectangle fading in.
 */
export function paperShift({ delay = 0, reduced = false }: Options = {}): Variants {
  if (reduced) return still
  return {
    hidden: { opacity: 0, y: distance.sm, rotate: -0.4 },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: { duration: duration.base, delay, ease: ease.paper },
    },
  }
}

/**
 * Stamp impact — a stamp or wax seal striking the page.
 * Comes in oversized, lands hard, and stays slightly off-axis the
 * way a hand-pressed stamp does.
 */
export function stampImpact({ delay = 0, reduced = false }: Options = {}): Variants {
  if (reduced) return still
  return {
    hidden: { opacity: 0, scale: 1.6, rotate: -8 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: -3,
      transition: { duration: duration.quick, delay, ease: ease.stamp },
    },
  }
}

/**
 * Parent for staggered children. Pair with any primitive above on the
 * children — replaces the hand-written `delay: index * 0.06` that was
 * duplicated in BentoTile and BuildSection.
 */
export function staggerParent({ each = stagger, reduced = false } = {}): Variants {
  return {
    hidden: {},
    visible: { transition: { staggerChildren: reduced ? 0 : each } },
  }
}

/** Standard viewport config: reveal once, slightly before fully in view. */
export const revealOnce = { once: true, margin: '0px 0px -12% 0px' } as const
