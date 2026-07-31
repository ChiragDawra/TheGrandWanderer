'use client'
import { useEffect } from 'react'
import { useMotionValue, useSpring, type MotionValue } from 'framer-motion'
import { useViewport } from './useViewport'

export interface PointerVector {
  /** −1 (left edge) … 0 (centre) … 1 (right edge). */
  x: MotionValue<number>
  /** −1 (top) … 0 (centre) … 1 (bottom). */
  y: MotionValue<number>
  /** True when nothing is actually tracking a pointer. */
  idle: boolean
}

/*
  Where the pointer is, as a direction from the middle of the screen.

  Normalised rather than absolute so anything can read it without
  knowing its own position: the avatar turns toward it, the compass
  needle points at it, and both stay in agreement because they are
  reading one value rather than each running their own listener.

  Springs, not raw values. A head that snaps to the cursor reads as a
  glitch; one that leans after it reads as attention. The spring is
  also what keeps this cheap — it is one rAF loop feeding MotionValues,
  so nothing above it re-renders on pointer move.

  Three behaviours by capability:

  · fine pointer   — tracks.
  · coarse pointer — drifts on a slow loop instead of sitting dead
                     still. A phone has no cursor to follow, but the
                     rule for this site is that motion is never
                     something a phone loses, so it gets a tide of its
                     own rather than a frozen figure.
  · reduced motion — parked at centre, permanently.
*/
export function usePointerVector(): PointerVector {
  const { coarse, reduced } = useViewport()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const spring = { stiffness: 90, damping: 18, mass: 0.6 }
  const x = useSpring(rawX, spring)
  const y = useSpring(rawY, spring)

  useEffect(() => {
    if (reduced) {
      rawX.set(0)
      rawY.set(0)
      return
    }

    if (coarse) {
      /*
        No pointer to follow. A long, shallow Lissajous figure — the
        two axes on different periods, so the drift never repeats a
        path exactly and never reads as a loop.
      */
      let frame = 0
      const start = performance.now()
      const tick = (now: number) => {
        const t = (now - start) / 1000
        rawX.set(Math.sin(t * 0.34) * 0.55)
        rawY.set(Math.sin(t * 0.21) * 0.4)
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(frame)
    }

    const onMove = (e: MouseEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    /* Recentre when the pointer leaves rather than freezing mid-lean. */
    const onLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    window.addEventListener('blur', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.removeEventListener('blur', onLeave)
    }
  }, [coarse, reduced, rawX, rawY])

  return { x, y, idle: reduced }
}
