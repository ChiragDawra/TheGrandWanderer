'use client'
import { useEffect, useState } from 'react'

const LABELS = ['Intro', 'Build', 'Services', 'Showcase', 'Connect']
const SECTION_COUNT = 5

export default function SectionNav() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const pct = scrollable > 0 ? window.scrollY / scrollable : 0
      const idx = Math.min(
        SECTION_COUNT - 1,
        Math.round(pct * (SECTION_COUNT - 1))
      )
      setActive(idx)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4"
      aria-hidden
    >
      {LABELS.map((label, i) => (
        <div key={label} className="flex items-center gap-2 group">
          {/* Tooltip */}
          <span
            className="font-mono text-[8px] tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap"
            style={{ color: 'rgba(247,237,216,0.5)' }}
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
