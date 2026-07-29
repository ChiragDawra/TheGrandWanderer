'use client'
import { useReducedMotion as useFramerReducedMotion } from 'framer-motion'

/*
  Single source for the reduced-motion predicate.

  The old code wrote this check out four separate times — Portfolio,
  TravelSection, SectionNav and CustomCursor — and they resolved at
  different moments (one during render, three in effects), so the same
  user could get inconsistent answers within one page.

  framer-motion's implementation is already SSR-safe and subscribes to
  changes, so this wraps rather than reimplements it. The only addition
  is coercing its `boolean | null` to a definite boolean: `null` means
  "not resolved yet", which only occurs before hydration — and nothing
  scroll-driven can fire before then.
*/
export function useReducedMotion(): boolean {
  return useFramerReducedMotion() ?? false
}
