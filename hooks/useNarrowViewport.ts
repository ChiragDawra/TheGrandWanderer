'use client'
import { useEffect, useState } from 'react'

/*
  True below the `md` breakpoint — the same 768px the Tailwind config
  uses, so a component's layout branch and its utility classes cannot
  disagree about where "narrow" starts.

  For chapters whose composition is horizontal, this is a correctness
  question rather than a styling one: a pinned sideways traverse has no
  sensible narrow-screen form, so those chapters need to know they are
  on one and lay themselves out down the page instead.

  Starts false so server and first client render agree, exactly as
  usePointerCoarse does; anything reading it must therefore degrade
  safely rather than depend on it before hydration.
*/
export function useNarrowViewport(): boolean {
  const [narrow, setNarrow] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    setNarrow(mq.matches)

    const onChange = (e: MediaQueryListEvent) => setNarrow(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return narrow
}
