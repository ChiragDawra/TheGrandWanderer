'use client'
import { ReactNode, useState } from 'react'

interface TextRevealCardProps {
  front: ReactNode
  reveal: ReactNode
  className?: string
}

/** Swaps `front` for `reveal` on hover OR keyboard focus (focus-within-style) — never mouse-only. */
export default function TextRevealCard({ front, reveal, className }: TextRevealCardProps) {
  const [active, setActive] = useState(false)

  return (
    <div
      className={className}
      style={{ position: 'relative' }}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <div style={{ opacity: active ? 0 : 1, transition: 'opacity 0.35s ease' }}>{front}</div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: active ? 1 : 0,
          transform: active ? 'translateY(0)' : 'translateY(6px)',
          transition: 'opacity 0.35s ease, transform 0.35s ease',
          pointerEvents: active ? 'auto' : 'none',
        }}
      >
        {reveal}
      </div>
    </div>
  )
}
