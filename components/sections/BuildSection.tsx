'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import SectionLabel    from '@/components/ui/SectionLabel'
import ScrambleText    from '@/components/ui/ScrambleText'
import TextRevealCard  from '@/components/ui/TextRevealCard'

const PROJECTS = [
  {
    num:    '01',
    name:   'Brain Bug',
    sub:    'AI Coding Mistake Predictor',
    desc:   'Analyses your code context in real-time and flags the logical error you\'re about to make — before you make it.',
    depth:  'Real-time AST diffing against the active buffer, served through a typed FastAPI layer — flags mistakes before they run.',
    stack:  ['Python', 'TensorFlow', 'FastAPI', 'VS Code API'],
    accent: '#F5E642',
    tag:    'AI · DEV TOOLS',
  },
  {
    num:    '02',
    name:   'Sentinel Ops',
    sub:    'Anti-UAV Drone Monitor',
    desc:   'Real-time drone detection & classification using computer vision. 96% accuracy on mAP50 benchmark.',
    depth:  'YOLOv8 inference pipeline tuned to 96% mAP50, streaming detections to a React dashboard in real time.',
    stack:  ['YOLOv8', 'Python', 'OpenCV', 'React'],
    accent: '#5C7A6A',
    tag:    'CV · DEFENSE',
  },
  {
    num:    '03',
    name:   'Scholar Sync',
    sub:    'Smart Study Platform',
    desc:   'Daily interactive study companion — tracks goals, generates adaptive quizzes, maps your learning curve.',
    depth:  'Adaptive quiz generation via OpenAI, backed by a normalized Postgres schema tracking per-user mastery curves.',
    stack:  ['Next.js', 'OpenAI', 'PostgreSQL', 'Node.js'],
    accent: '#E8611A',
    tag:    'EDTECH · AI',
  },
  {
    num:    '04',
    name:   'Caffeine Tracker',
    sub:    'iOS Health App',
    desc:   'Tracks daily caffeine intake, sets smart personal limits, and visualises your sleep-caffeine correlation.',
    depth:  'Native SwiftUI + HealthKit integration — intake/sleep correlation computed entirely on-device, no server round-trip.',
    stack:  ['Swift', 'SwiftUI', 'HealthKit', 'CoreData'],
    accent: '#C49A1C',
    tag:    'IOS · HEALTH',
  },
]

export default function BuildSection() {
  return (
    <section
      className="relative w-full h-full flex flex-col px-8 md:px-14 py-10 overflow-hidden"
      style={{ background: 'var(--void)' }}
      data-cursor="light"
      aria-label="Projects"
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(var(--neon) 1px, transparent 1px), linear-gradient(90deg, var(--neon) 1px, transparent 1px)',
          backgroundSize:  '60px 60px',
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-8 flex-shrink-0">
        <SectionLabel number="01" title="The Workshop" light />
        <span className="hidden md:block font-mono text-[10px] tracking-widest" style={{ color: 'rgba(245,230,66,0.3)' }}>
          HOVER OR FOCUS FOR DEPTH
        </span>
        <ScrambleText
          text="BUILD · SHIP · REPEAT"
          className="font-mono text-[10px] tracking-[0.4em]"
          style={{ color: 'rgba(245,230,66,0.35)' }}
        />
      </div>

      {/* Heading */}
      <div className="relative z-10 mb-8 flex-shrink-0">
        <h2
          className="font-display font-bold leading-none"
          style={{ fontSize: 'clamp(40px,6vw,96px)', color: 'var(--cream)' }}
        >
          Things I&apos;ve{' '}
          <span style={{ WebkitTextStroke: '1px var(--neon)', color: 'transparent' }}>Built.</span>
        </h2>
      </div>

      {/* Project grid */}
      <div className="relative z-10 flex-1 grid grid-cols-2 gap-3 min-h-0">
        {PROJECTS.map((p, i) => (
          <TiltCard key={p.num} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

function TiltCard({ project: p, index }: { project: typeof PROJECTS[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width  - 0.5   // -0.5 to 0.5
    const y = (e.clientY - r.top)  / r.height - 0.5
    el.style.transition = 'transform 0.08s linear'
    el.style.transform  = `perspective(600px) rotateX(${y * -14}deg) rotateY(${x * 14}deg) scale(1.03)`
  }

  const onLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.transition = 'transform 0.55s cubic-bezier(0.23,1,0.32,1)'
    el.style.transform  = 'perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)'
  }

  return (
    <motion.div
      ref={cardRef}
      className="relative flex flex-col justify-between p-4 cursor-pointer overflow-hidden"
      style={{
        background:  'rgba(255,255,255,0.03)',
        border:      `1px solid ${p.accent}22`,
        borderTop:   `2px solid ${p.accent}`,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
    >
      <TextRevealCard
        className="flex-1 flex flex-col justify-between"
        front={
          <div className="h-full flex flex-col justify-between" tabIndex={0}>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-[9px]" style={{ color: p.accent }}>{p.num}</span>
                <span className="font-mono text-[8px] tracking-wider" style={{ color: 'rgba(247,237,216,0.2)' }}>{p.tag}</span>
              </div>
              <h3 className="font-display font-bold mb-0.5" style={{ fontSize: 'clamp(16px,2vw,22px)', color: 'var(--cream)' }}>
                {p.name}
              </h3>
              <p className="font-mono text-[9px] tracking-wider mb-2" style={{ color: p.accent }}>{p.sub}</p>
              <p className="font-sans text-xs leading-relaxed" style={{ color: 'rgba(247,237,216,0.4)', fontSize: 'clamp(10px,1.1vw,12px)' }}>
                {p.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-1 mt-3">
              {p.stack.slice(0, 3).map(s => (
                <span
                  key={s}
                  className="font-mono border px-1.5 py-0.5"
                  style={{ fontSize: '8px', borderColor: `${p.accent}33`, color: 'rgba(247,237,216,0.3)' }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        }
        reveal={
          <div
            className="h-full flex flex-col justify-center p-1"
            style={{ background: `${p.accent}0D` }}
          >
            <span className="font-mono text-[8px] tracking-[0.3em] mb-2" style={{ color: p.accent }}>
              TECHNICAL DEPTH
            </span>
            <p className="font-sans leading-relaxed" style={{ color: 'var(--cream)', fontSize: 'clamp(10px,1.1vw,12px)' }}>
              {p.depth}
            </p>
          </div>
        }
      />

      {/* Glow accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(90deg, ${p.accent}66, transparent)` }}
      />
    </motion.div>
  )
}
