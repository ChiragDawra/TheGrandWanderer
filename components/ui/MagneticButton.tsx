'use client'
import { ease, duration } from '@/lib/motion/tokens'
import { useRef, ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
  strength?: number
}

export default function MagneticButton({ children, className, style, onClick, strength = 0.38 }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left - r.width  / 2
    const y = e.clientY - r.top  - r.height / 2
    el.style.transition = 'transform 0.08s linear'
    el.style.transform  = `translate(${x * strength}px, ${y * strength}px)`
  }

  const onLeave = () => {
    const el = wrapRef.current
    if (!el) return
    el.style.transition = `transform ${duration.base}s cubic-bezier(${ease.standard.join(',')})`
    el.style.transform  = 'translate(0,0)'
  }

  return (
    <div
      ref={wrapRef}
      className={`inline-block ${className ?? ''}`}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
