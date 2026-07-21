'use client'
import { motion } from 'framer-motion'
import SectionLabel  from '@/components/ui/SectionLabel'
import ScrambleText  from '@/components/ui/ScrambleText'
import SplitHeadline from '@/components/ui/SplitHeadline'

export default function ShowcaseSection() {
  return (
    <section
      className="relative w-full h-full flex flex-col px-8 md:px-14 py-10 overflow-hidden"
      style={{ background: 'var(--navy)' }}
      data-cursor="light"
      aria-label="Showcase"
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(var(--sage) 1px, transparent 1px), linear-gradient(90deg, var(--sage) 1px, transparent 1px)',
          backgroundSize:  '48px 48px',
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between mb-6 flex-shrink-0">
        <SectionLabel number="03" title="Under the Hood" light />
        <ScrambleText
          text="ONE PROJECT, ONE MICROSCOPE"
          className="hidden md:block font-mono text-[10px] tracking-[0.3em]"
          style={{ color: 'rgba(247,237,216,0.25)' }}
        />
      </div>

      {/* Main layout */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-5 gap-8 items-center min-h-0">

        {/* Left: copy */}
        <div className="lg:col-span-2 flex flex-col justify-center">
          <motion.div
            className="mb-4"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-mono text-[10px] tracking-[0.4em]" style={{ color: 'var(--amber)' }}>
              CASE STUDY · SENTINEL OPS
            </span>
          </motion.div>

          <SplitHeadline
            lines={['Detection', 'at speed.']}
            size="clamp(40px,6vw,96px)"
            color="var(--cream)"
            outlineColor="var(--neon)"
            className="mb-6"
          />

          <motion.p
            className="font-sans text-sm leading-relaxed mb-6 max-w-xs"
            style={{ color: 'rgba(247,237,216,0.5)' }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Sentinel Ops is a real-time anti-UAV detection system — a YOLOv8 pipeline classifying
            airborne objects and streaming results to a live dashboard.
          </motion.p>

          <motion.div
            className="flex flex-col gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            {[
              '96% accuracy on the mAP50 benchmark',
              'YOLOv8 + OpenCV inference pipeline',
              'Live detection feed over WebSockets',
              'React dashboard, sub-second latency',
            ].map(item => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full" style={{ background: 'var(--amber)' }} />
                <span className="font-mono text-[10px] tracking-wide" style={{ color: 'rgba(247,237,216,0.6)' }}>
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: dashboard mockup */}
        <div className="lg:col-span-3 flex items-center justify-center">
          <motion.div
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22,1,0.36,1] }}
          >
            <DashboardMockup />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── Mock Sentinel Ops detection dashboard, in a browser frame ─── */
function DashboardMockup() {
  const detections = [
    { id: 'DJI Phantom 4',   conf: '98.2%', status: 'TRACKED'  },
    { id: 'Fixed-Wing UAV',  conf: '94.6%', status: 'TRACKED'  },
    { id: 'Unknown Object',  conf: '71.3%', status: 'ANALYZING' },
  ]

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        borderRadius: 10,
        boxShadow:    '0 40px 100px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)',
      }}
    >
      {/* Browser chrome */}
      <div style={{ background: '#1E1E1E', height: 36, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 6, flexShrink: 0 }}>
        {['#FF5F57', '#FFBD2E', '#28CA41'].map(c => (
          <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, flexShrink: 0 }} />
        ))}
        <div style={{ flex: 1, marginLeft: 10, background: '#2A2A2A', borderRadius: 4, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
            sentinel-ops.local/dashboard
          </span>
        </div>
      </div>

      {/* Dashboard content */}
      <div style={{ background: '#0A0F1A', minHeight: 380 }}>

        {/* Nav */}
        <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 28px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#F5E642', letterSpacing: '0.1em', fontWeight: 700 }}>
            SENTINEL OPS
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#28CA41' }} />
            <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(247,237,216,0.5)', letterSpacing: '0.15em' }}>
              LIVE · 30 FPS
            </span>
          </div>
        </nav>

        {/* Feed area */}
        <div style={{ padding: '20px 28px', position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              height: 180,
              borderRadius: 6,
              background: 'linear-gradient(135deg, #0F1825 0%, #1A2744 100%)',
              border: '1px solid rgba(92,122,106,0.3)',
              overflow: 'hidden',
              marginBottom: 16,
            }}
          >
            {/* Simulated bounding boxes */}
            <div style={{ position: 'absolute', top: '20%', left: '15%', width: 90, height: 60, border: '1.5px solid #F5E642', borderRadius: 2 }}>
              <span style={{ position: 'absolute', top: -16, left: 0, fontFamily: 'monospace', fontSize: 8, color: '#F5E642' }}>98.2%</span>
            </div>
            <div style={{ position: 'absolute', top: '45%', left: '55%', width: 70, height: 45, border: '1.5px solid #5C7A6A', borderRadius: 2 }}>
              <span style={{ position: 'absolute', top: -16, left: 0, fontFamily: 'monospace', fontSize: 8, color: '#5C7A6A' }}>94.6%</span>
            </div>
            {/* Scan line */}
            <div className="animate-pulse-slow" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 0%, rgba(245,230,66,0.04) 50%, transparent 100%)' }} />
          </div>

          {/* Detection list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {detections.map(d => (
              <div
                key={d.id}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 4,
                  borderLeft: `2px solid ${d.status === 'TRACKED' ? '#F5E642' : '#5C7A6A'}`,
                }}
              >
                <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#F7EDD8' }}>{d.id}</span>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(247,237,216,0.5)' }}>{d.conf}</span>
                  <span style={{ fontFamily: 'monospace', fontSize: 8, color: d.status === 'TRACKED' ? '#F5E642' : '#5C7A6A', letterSpacing: '0.1em' }}>
                    {d.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div style={{ padding: '10px 28px', background: '#080C14', borderTop: '1px solid rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(247,237,216,0.3)', letterSpacing: '0.1em' }}>YOLOv8 · mAP50 96%</span>
          <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(247,237,216,0.15)', letterSpacing: '0.2em' }}>BUILT BY CHIRAG DAWRA</span>
        </div>
      </div>
    </div>
  )
}
