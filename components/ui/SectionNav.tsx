'use client'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const LABELS = ['Intro', 'Build', 'Mastery', 'Showcase', 'Wanderer', 'Connect']

// The rig (Intro/Build/Mastery/Showcase) has no individually-scrollable DOM
// position — all four planes live at the same spot, offset only in 3D. So
// active-section detection needs two different strategies depending on
// layout mode: proportional split of the #journey block for the rig, vs
// direct offsetTop landmarks for the fallback stack (see Portfolio.tsx).
export default function SectionNav() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const use3D = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      && !window.matchMedia('(pointer: coarse)').matches

    const computeActive = () => {
      // Bias slightly past the viewport top so "active" reflects what's
      // mostly in view, not just what's barely crossed the top edge.
      const y = window.scrollY + window.innerHeight * 0.4

      if (use3D) {
        const journey = document.getElementById('journey')
        const connect = document.getElementById('connect')
        if (!journey || !connect) return 0

        const journeyTop    = journey.offsetTop
        const journeyHeight = journey.offsetHeight
        const connectTop    = connect.offsetTop

        if (y < journeyTop + journeyHeight) {
          const pct = Math.max(0, (y - journeyTop) / journeyHeight)
          return Math.min(3, Math.floor(pct * 4))
        }
        return y < connectTop ? 4 : 5
      }

      const ids = ['sec-intro', 'sec-build', 'sec-mastery', 'sec-showcase', 'travel', 'connect']
      let idx = 0
      ids.forEach((id, i) => {
        const el = document.getElementById(id)
        if (el && y >= el.offsetTop) idx = i
      })
      return idx
    }

    const onScroll = () => setActive(computeActive())
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4"
      aria-hidden
    >
      {LABELS.map((label, i) => (
        <div key={label} className="flex items-center gap-2 group">
          {/* Label — brightens when active, otherwise faint until hovered */}
          <span
            className={cn(
              'font-mono text-[8px] tracking-widest whitespace-nowrap transition-opacity duration-200',
              active === i ? 'opacity-90' : 'opacity-0 group-hover:opacity-60'
            )}
            style={{ color: 'rgba(247,237,216,0.9)' }}
          >
            {label.toUpperCase()}
          </span>
          {/* Dot */}
          <div
            className="rounded-full transition-all duration-400"
            style={{
              width:   active === i ? 8  : 4,
              height:  active === i ? 8  : 4,
              background: active === i ? 'var(--amber)' : 'rgba(247,237,216,0.25)',
              boxShadow:  active === i ? '0 0 8px var(--amber)' : 'none',
              transitionDuration: '0.4s',
            }}
          />
        </div>
      ))}
    </div>
  )
}
