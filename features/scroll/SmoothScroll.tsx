'use client'
import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

/*
  Smooth scroll, mounted once for the whole document.

  Previously Lenis was created inside the 3D rig's effect and guarded
  by the same `use3D` flag, so touch and reduced-motion users got no
  smooth scroll at all — the rig's capability check was silently
  deciding an unrelated concern. Now it is its own component with its
  own reason to bail: reduced motion, and nothing else.

  The GSAP ticker still drives Lenis so any ScrollTrigger in the tree
  stays in step with the smoothed scroll position.
*/
export default function SmoothScroll() {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({ duration: 1.4, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)

    const ticker = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(ticker)
    }
  }, [reduced])

  return null
}
