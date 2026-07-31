'use client'
import { useEffect, useState } from 'react'
import { useNarrowViewport } from './useNarrowViewport'
import { usePointerCoarse } from './usePointerCoarse'
import { useReducedMotion } from './useReducedMotion'

export interface Viewport {
  /** Below the `md` breakpoint. Gates *layout*, never motion. */
  narrow: boolean
  /** Touch or stylus rather than a mouse. */
  coarse: boolean
  /** The user asked for less movement. Gates motion. */
  reduced: boolean
  /** False until after hydration — see below. */
  mounted: boolean
}

/*
  The three capability predicates, read once.

  Chapters were reaching for these individually and, worse, using
  `reduced` where they meant `narrow`: 03 and 04 sized their pinned
  scenes off `reduced`, so a phone with motion enabled got the full
  260vh desktop traverse. They are unrelated questions and both need
  answering, so they arrive together now.

  `mounted` exists because the media-query hooks start false to keep
  the server and first client render in agreement. A chapter that
  branches its layout on `narrow` alone therefore renders the desktop
  form on the server and reflows a frame later. Branch on
  `narrow && mounted` and the server emits the unbound, always-safe
  variant instead — no pinned scene before the hook can correct it.

  The rule this encodes: `narrow` changes what the layout is, never
  whether it animates. Every motion in the site runs on a phone.
*/
export function useViewport(): Viewport {
  const narrow  = useNarrowViewport()
  const coarse  = usePointerCoarse()
  const reduced = useReducedMotion()

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return { narrow, coarse, reduced, mounted }
}
