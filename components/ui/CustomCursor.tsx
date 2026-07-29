'use client'
import { useEffect, useRef, useState } from 'react'
import { usePointerCoarse } from '@/hooks/usePointerCoarse'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/*
  Custom cursor.

  Uses the shared capability hooks rather than calling matchMedia
  itself — that predicate used to be written out in four places.

  Under reduced motion the ring snaps to the pointer instead of easing
  toward it. It still renders: globals.css hides the native cursor on
  fine pointers, so bailing out entirely would leave those users with
  no cursor at all.
*/
export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef  = useRef<HTMLDivElement>(null)
  const pos     = useRef({ x: -100, y: -100 })
  const smooth  = useRef({ x: -100, y: -100 })
  const raf     = useRef(0)
  const seen    = useRef(false)

  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [dark,    setDark]    = useState(false)

  const coarse  = usePointerCoarse()
  const reduced = useReducedMotion()

  useEffect(() => {
    if (coarse) return

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (!seen.current) {
        seen.current = true
        setVisible(true)
      }
      const el = e.target as HTMLElement
      setHovered(!!el.closest('a,button,[role="button"],input,textarea'))
      // Sections declare which cursor treatment they need.
      const scope = el.closest('[data-cursor]') as HTMLElement | null
      setDark(scope?.dataset.cursor === 'dark')
    }
    const onLeave = () => setVisible(false)

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    const tick = () => {
      const t = reduced ? 1 : 0.14
      smooth.current.x = lerp(smooth.current.x, pos.current.x, t)
      smooth.current.y = lerp(smooth.current.y, pos.current.y, t)
      if (ringRef.current) {
        ringRef.current.style.transform =
          `translate(${smooth.current.x - 18}px, ${smooth.current.y - 18}px)`
      }
      if (dotRef.current) {
        dotRef.current.style.transform =
          `translate(${pos.current.x - 3}px, ${pos.current.y - 3}px)`
      }
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)

    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf.current)
    }
  }, [coarse, reduced])

  if (coarse) return null

  const color = dark ? 'rgb(var(--c-text-on-paper))' : 'rgb(var(--c-accent))'

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[60] transition-opacity duration-300"
        style={{ opacity: visible ? 1 : 0, willChange: 'transform' }}
      >
        <div
          className="rounded-full border transition-all duration-200"
          style={{
            width:       hovered ? 44 : 36,
            height:      hovered ? 44 : 36,
            borderColor: color,
            borderWidth: hovered ? 2 : 1,
            opacity:     hovered ? 0.7 : 0.45,
            transform:   `translate(${hovered ? -4 : 0}px, ${hovered ? -4 : 0}px)`,
          }}
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[60]"
        style={{ opacity: visible ? 1 : 0, willChange: 'transform' }}
      >
        <div className="w-[6px] h-[6px] rounded-full" style={{ background: color }} />
      </div>
    </>
  )
}
