'use client'
import { cn } from '@/lib/utils'

/*
  Coordinate marker. Bible 06-Component-Library.

  A surveyed point on the Expedition Map: crosshair, ring, and its
  lat/lon read out beside it. Active state expands the ring rather
  than scaling the whole marker, so the point itself never moves off
  its coordinate.
*/

interface Props {
  lat: string
  lon: string
  label: string
  active?: boolean
  className?: string
}

export default function CoordinateMarker({ lat, lon, label, active = false, className }: Props) {
  return (
    <span className={cn('flex items-center gap-2', className)}>
      <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden className="shrink-0">
        {/* Crosshair */}
        <line x1="13" y1="0"  x2="13" y2="7"  stroke="rgb(var(--c-accent) / 0.7)" strokeWidth="0.8" />
        <line x1="13" y1="19" x2="13" y2="26" stroke="rgb(var(--c-accent) / 0.7)" strokeWidth="0.8" />
        <line x1="0"  y1="13" x2="7"  y2="13" stroke="rgb(var(--c-accent) / 0.7)" strokeWidth="0.8" />
        <line x1="19" y1="13" x2="26" y2="13" stroke="rgb(var(--c-accent) / 0.7)" strokeWidth="0.8" />
        {/* Ring — widens when surveyed */}
        <circle
          cx="13" cy="13"
          r={active ? 9 : 6}
          fill="none"
          stroke="rgb(var(--c-accent))"
          strokeWidth="1"
          className="transition-all duration-300"
        />
        <circle cx="13" cy="13" r="2" fill="rgb(var(--c-accent))" />
      </svg>

      <span className="font-mono text-label leading-tight text-accent-rule/80">
        <span className="block">{lat}</span>
        <span className="block">{lon}</span>
        <span className="sr-only">{label}</span>
      </span>
    </span>
  )
}
