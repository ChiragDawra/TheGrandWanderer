'use client'

/*
  Travel ticket. Bible 06-Component-Library.

  A stub tucked into the journal. The notch pair and the perforation
  are what make it read as a ticket rather than a bordered box, so
  they are drawn rather than implied — the notches are masked circles
  cut out of the left and right edges.
*/

interface Props {
  from: string
  to: string
  code: string
  date: string
  /** Fixed per instance so placement stays deterministic. */
  rotate?: number
  /**
   * The surface the stub is tucked against. The notches are cut-outs,
   * so they have to be painted in whatever is behind the ticket — get
   * this wrong and the cut-outs read as two dark dots on the edges.
   */
  on?: 'ink' | 'paper'
}

export default function TravelTicket({ from, to, code, date, rotate = 0, on = 'ink' }: Props) {
  const notch = on === 'paper' ? 'bg-surface-paper' : 'bg-surface-ink'

  return (
    <div
      className="relative inline-flex select-none bg-surface-paper-alt text-text-on-paper shadow-md"
      style={{ rotate: `${rotate}deg` }}
    >
      {/* Notches */}
      <span
        aria-hidden
        className={`absolute -left-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full ${notch}`}
      />
      <span
        aria-hidden
        className={`absolute -right-2 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full ${notch}`}
      />

      <div className="px-4 py-3">
        <div className="font-mono text-label tracking-[0.25em] text-text-on-paper-muted/70">
          {from.toUpperCase()} → {to.toUpperCase()}
        </div>
        <div className="mt-1 font-display text-lead font-bold leading-none">{code}</div>
      </div>

      {/* Perforation */}
      <div className="my-2 border-l border-dashed border-edge-on-paper" aria-hidden />

      <div className="flex items-center px-4 py-3">
        <span className="font-mono text-label tracking-[0.2em] text-text-on-paper-muted/70">
          {date}
        </span>
      </div>
    </div>
  )
}
