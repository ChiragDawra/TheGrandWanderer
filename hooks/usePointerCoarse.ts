'use client'
import { useEffect, useState } from 'react'

/*
  True when the primary input is touch/stylus rather than a mouse.

  Starts false so the server and the first client render agree — a
  coarse-pointer user briefly gets the fine-pointer branch, which is
  why anything using this must degrade safely rather than depend on it
  for correctness (e.g. CustomCursor simply never paints).
*/
export function usePointerCoarse(): boolean {
  const [coarse, setCoarse] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: coarse)')
    setCoarse(mq.matches)

    const onChange = (e: MediaQueryListEvent) => setCoarse(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return coarse
}
