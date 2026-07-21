'use client'
import SectionLabel from '@/components/ui/SectionLabel'
import ScrambleText from '@/components/ui/ScrambleText'
import BentoTile     from '@/components/ui/BentoTile'

const DOMAINS = [
  {
    name:   'AI / ML',
    desc:   'Computer vision and LLM-backed systems shipped, not just studied — Sentinel Ops\' 96% mAP50 detector, Scholar Sync\'s adaptive quiz engine.',
    accent: '#5C7A6A',
    span:   'lg' as const,
    stat:   '96%',
    statLabel: 'mAP50 · Sentinel Ops',
  },
  {
    name:   'Backend & APIs',
    desc:   'Typed, end-to-end services — FastAPI, Node, and Next.js API routes powering everything from real-time inference to CRUD at scale.',
    accent: '#E8611A',
    span:   'md' as const,
  },
  {
    name:   'Frontend Engineering',
    desc:   'Component-driven interfaces with intentional motion — the render pipeline behind this exact page (GSAP, Framer Motion, Tailwind).',
    accent: '#C49A1C',
    span:   'md' as const,
  },
  {
    name:   'Security-Minded',
    desc:   'Typed boundaries, validated inputs, least-privilege API design by default — practice, not a buzzword on a résumé.',
    accent: '#F5E642',
    span:   'sm' as const,
  },
  {
    name:   'Mobile',
    desc:   'Native iOS with SwiftUI + HealthKit — Caffeine Tracker runs its correlation logic entirely on-device.',
    accent: '#7BA8C4',
    span:   'sm' as const,
  },
  {
    name:   'Infra & Deploy',
    desc:   'CI-friendly Next.js apps, Postgres, and Vercel — shipped solo, end to end, no hand-off required.',
    accent: '#A8390D',
    span:   'sm' as const,
  },
]

export default function MasterySection() {
  return (
    <section
      className="relative w-full h-full flex flex-col px-8 md:px-14 py-10 overflow-hidden"
      style={{ background: 'var(--parch)' }}
      data-cursor="dark"
      aria-label="Mastery"
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #141008 1px, transparent 1px)',
          backgroundSize:  '28px 28px',
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-6 flex-shrink-0">
        <SectionLabel number="02" title="What I Bring" />
        <ScrambleText
          text="DEPTH OVER BUZZWORDS"
          className="hidden md:block font-mono text-[10px] tracking-[0.3em]"
          style={{ color: 'rgba(20,16,8,0.3)' }}
        />
      </div>

      {/* Heading */}
      <div className="relative z-10 mb-8 flex-shrink-0">
        <h2
          className="font-display font-bold leading-none"
          style={{ fontSize: 'clamp(40px,6vw,96px)', color: 'var(--ink)' }}
        >
          Skill,{' '}
          <span style={{ WebkitTextStroke: '1.5px var(--amber)', color: 'transparent' }}>proven.</span>
        </h2>
      </div>

      {/* Bento grid */}
      <div className="relative z-10 flex-1 grid grid-cols-2 md:grid-cols-4 [grid-auto-flow:dense] gap-3 min-h-0">
        {DOMAINS.map((d, i) => (
          <BentoTile key={d.name} span={d.span} accent={d.accent} index={i} light>
            <div className="h-full flex flex-col justify-between">
              <div>
                <div className="w-8 h-px mb-3" style={{ background: d.accent }} />
                <h3 className="font-display font-bold mb-2" style={{ fontSize: 'clamp(16px,2.2vw,26px)', color: 'var(--ink)' }}>
                  {d.name}
                </h3>
                <p className="font-sans leading-relaxed" style={{ color: 'rgba(20,16,8,0.55)', fontSize: 'clamp(11px,1.2vw,13px)' }}>
                  {d.desc}
                </p>
              </div>
              {'stat' in d && (
                <div className="mt-6">
                  <p className="font-display font-bold leading-none" style={{ fontSize: 'clamp(48px,6vw,88px)', color: d.accent }}>
                    {d.stat}
                  </p>
                  <p className="font-mono text-[10px] tracking-widest mt-2" style={{ color: 'rgba(20,16,8,0.4)' }}>
                    {d.statLabel?.toUpperCase()}
                  </p>
                </div>
              )}
            </div>
          </BentoTile>
        ))}
      </div>
    </section>
  )
}
