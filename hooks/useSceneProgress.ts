'use client'
import { useScroll } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import type { RefObject } from 'react'

/*
  One 0 → 1 progress signal per chapter.

  Every scene drives its own choreography from this rather than each
  wiring up its own ScrollTrigger or raw scroll listener, which is what
  the old code did in four different places (Portfolio, TravelSection,
  SectionNav, ProgressBar) with no shared timing source.

  Default offset spans the scene's full pass through the viewport:
  0 when its top hits the bottom edge, 1 when its bottom clears the top.
*/
export function useSceneProgress(
  ref: RefObject<HTMLElement>,
  offset: [string, string] = ['start end', 'end start'],
): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target: ref,
    // framer's own offset type is a union of template literals; the
    // public surface here stays a plain string pair for callers.
    offset: offset as never,
  })
  return scrollYProgress
}
