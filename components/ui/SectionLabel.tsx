interface SectionLabelProps {
  number: string
  title:  string
  light?: boolean
}

export default function SectionLabel({ number, title, light }: SectionLabelProps) {
  const color = light ? 'rgba(247,237,216,0.5)' : 'rgba(20,16,8,0.35)'
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] tracking-[0.4em]" style={{ color }}>
        {number}
      </span>
      <div className="w-8 h-px" style={{ background: color }} />
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase" style={{ color }}>
        {title}
      </span>
    </div>
  )
}
