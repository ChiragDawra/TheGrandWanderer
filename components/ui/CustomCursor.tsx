'use client'
import { useEffect, useRef, useState } from 'react'
import { usePointerCoarse } from '@/hooks/usePointerCoarse'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/*
  Custom cursor.

  Uses the shared capability hooks rather than calling matchMedia
  itself — that predicate used to be written out in four places.

  Under reduced motion the ring snaps to the pointer instead of easing
  toward it. It still renders: the native cursor is hidden while this
  is mounted, so bailing out entirely would leave those users with no
  cursor at all.

  Two things about visibility are load-bearing:

  1. It re-shows. This used to latch — a `seen` ref flipped true on the
     first move and gated the only `setVisible(true)` in the file, so
     once `mouseleave` hid the cursor it never came back. Moving the
     pointer to the menu bar and back, or switching tabs, killed it
     until reload, on a page with no native cursor to fall back to.

  2. The native cursor is hidden by a class this component adds, not
     by a bare media query. A touch-capable laptop can report
     `pointer: coarse`, which makes this render nothing — and the old
     unconditional `cursor: none` then left that machine with no
     cursor at all. Hiding is now tied to this actually being on screen.
*/
export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef  = useRef<HTMLDivElement>(null)
  const pos     = useRef({ x: -100, y: -100 })
  const smooth  = useRef({ x: -100, y: -100 })
  const raf     = useRef(0)

  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [onPaper, setOnPaper] = useState(false)

  // Mirrors of the state above. mousemove fires far more often than
  // either value changes, and comparing here keeps the common move
  // from queueing a render that React would only discard.
  const hoveredRef = useRef(false)
  const paperRef   = useRef(false)
  const visibleRef = useRef(false)

  const coarse  = usePointerCoarse()
  const reduced = useReducedMotion()

  /* Hide the native cursor only while this one is actually mounted. */
  useEffect(() => {
    if (coarse) return
    const root = document.documentElement
    root.classList.add('has-custom-cursor')
    return () => root.classList.remove('has-custom-cursor')
  }, [coarse])

  useEffect(() => {
    if (coarse) return

    const show = () => {
      if (visibleRef.current) return
      visibleRef.current = true
      setVisible(true)
    }
    const hide = () => {
      if (!visibleRef.current) return
      visibleRef.current = false
      setVisible(false)
    }

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      show()

      const el = e.target as HTMLElement

      const isHovered = !!el.closest('a,button,[role="button"],input,textarea')
      if (isHovered !== hoveredRef.current) {
        hoveredRef.current = isHovered
        setHovered(isHovered)
      }

      // Chapters declare their surface; the cursor takes the contrast.
      const scope = el.closest('[data-surface]') as HTMLElement | null
      const paper = scope?.dataset.surface === 'paper'
      if (paper !== paperRef.current) {
        paperRef.current = paper
        setOnPaper(paper)
      }
    }

    document.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseenter', show)
    document.addEventListener('mouseleave', hide)
    window.addEventListener('blur', hide)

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
      document.removeEventListener('mouseenter', show)
      document.removeEventListener('mouseleave', hide)
      window.removeEventListener('blur', hide)
      cancelAnimationFrame(raf.current)
    }
  }, [coarse, reduced])

  if (coarse) return null

  /* Accent reads on ink; on cream it is close enough to the paper to
     lose the ring, so paper chapters get the ink cursor instead. */
  const color = onPaper ? 'rgb(var(--c-text-on-paper))' : 'rgb(var(--c-accent))'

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
