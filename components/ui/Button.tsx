'use client'
import { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import MagneticButton from '@/components/ui/MagneticButton'

interface ButtonProps {
  children: ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  light?: boolean
  className?: string
}

export default function Button({ children, href, onClick, variant = 'primary', light = false, className }: ButtonProps) {
  const primary = variant === 'primary'

  const classes = cn(
    'group inline-flex items-center justify-center gap-3 min-h-[52px] px-8 py-3.5',
    'font-mono text-sm tracking-widest uppercase transition-all duration-300',
    primary
      ? 'bg-amber text-cream shadow-[0_8px_24px_rgba(232,97,26,0.35)] hover:bg-rust hover:shadow-[0_8px_28px_rgba(168,57,13,0.45)]'
      : light
        ? 'border-2 border-cream/70 text-cream hover:bg-cream hover:text-ink'
        : 'border-2 border-amber text-amber hover:bg-amber hover:text-cream',
    className,
  )

  const external = href?.startsWith('http')

  return (
    <MagneticButton>
      {href ? (
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={classes}
        >
          {children}
        </a>
      ) : (
        <button onClick={onClick} className={classes}>
          {children}
        </button>
      )}
    </MagneticButton>
  )
}
