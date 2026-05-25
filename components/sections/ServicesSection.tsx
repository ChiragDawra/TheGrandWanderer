'use client'
import { motion } from 'framer-motion'
import SectionLabel  from '@/components/ui/SectionLabel'
import ScrambleText  from '@/components/ui/ScrambleText'
import MagneticButton from '@/components/ui/MagneticButton'

const SERVICES = [
  {
    num:   '01',
    name:  'Brand Website',
    desc:  'A fast, beautiful, mobile-first website that captures your brand\'s soul and converts visitors into guests.',
    icons: ['⚡', '📱', '🎨'],
    from:  '$299',
    accent:'#E8611A',
  },
  {
    num:   '02',
    name:  'Digital Menu',
    desc:  'QR-linked, easy to update anytime, zero printing costs. Looks better than any laminated card ever will.',
    icons: ['📋', '✏️', '🔗'],
    from:  '$149',
    accent:'#C49A1C',
  },
  {
    num:   '03',
    name:  'Booking System',
    desc:  'Reservation management that works 24/7. Email confirmations, calendar sync, no more missed tables.',
    icons: ['📅', '✉️', '🔔'],
    from:  '$199',
    accent:'#5C7A6A',
  },
  {
    num:   '04',
    name:  'Brand Identity',
    desc:  'Logo, colour palette, typography system — the visual language that makes your space unmistakable online.',
    icons: ['🎯', '🖌️', '✦'],
    from:  '$249',
    accent:'#E8B89A',
  },
]

const STATS = [
  { num: '6+',  label: 'Projects Shipped' },
  { num: '3',   label: 'Countries' },
  { num: '96%', label: 'ML Accuracy' },
  { num: '24h', label: 'Response Time' },
]

export default function ServicesSection() {
  const scrollToConnect = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }

  return (
    <section
      className="relative w-full h-full flex flex-col px-8 md:px-14 py-10 overflow-hidden"
      style={{ background: 'var(--navy)' }}
      data-cursor="light"
      aria-label="Services"
    >
      {/* Warm glow */}
      <div
        className="absolute bottom-0 left-0 w-1/2 h-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(232,97,26,0.06) 0%, transparent 70%)' }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between mb-6 flex-shrink-0">
        <SectionLabel number="02" title="What I Bring" light />
        <ScrambleText
          text="FOR CAFÉS · RESTAURANTS · BRANDS"
          className="hidden md:block font-mono text-[10px] tracking-[0.3em]"
          style={{ color: 'rgba(247,237,216,0.25)' }}
        />
      </div>

      {/* Main layout */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-5 gap-8 min-h-0">

        {/* Left: heading + stats */}
        <div className="lg:col-span-2 flex flex-col justify-between">
          <div>
            <h2
              className="font-display font-bold leading-none mb-4"
              style={{ fontSize: 'clamp(32px,5vw,68px)', color: 'var(--cream)' }}
            >
              Digital<br />
              <span style={{ WebkitTextStroke: '1.5px var(--amber)', color: 'transparent' }}>
                Presence
              </span>
              <br />for Places.
            </h2>
            <p
              className="font-sans text-sm leading-relaxed mb-6 max-w-xs"
              style={{ color: 'rgba(247,237,216,0.45)' }}
            >
              Your café already creates an experience. I build the digital version —
              so people find you, choose you, and come back.
            </p>
            <MagneticButton onClick={scrollToConnect}>
              <button
                className="group flex items-center gap-3 font-mono text-[10px] tracking-widest border px-5 py-2.5 transition-all duration-300"
                style={{ borderColor: 'var(--amber)', color: 'var(--amber)' }}
              >
                START A PROJECT
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </MagneticButton>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            {STATS.map(s => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-display font-bold" style={{ fontSize: 'clamp(24px,3vw,40px)', color: 'var(--amber)' }}>
                  {s.num}
                </p>
                <p className="font-mono text-[9px] tracking-widest" style={{ color: 'rgba(247,237,216,0.3)' }}>
                  {s.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: service cards 2×2 */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SERVICES.map((svc, i) => (
            <motion.div
              key={svc.num}
              className="relative flex flex-col justify-between p-5 overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border:     `1px solid ${svc.accent}22`,
                borderLeft: `3px solid ${svc.accent}`,
              }}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[9px]" style={{ color: svc.accent }}>{svc.num}</span>
                  <div className="flex gap-1">
                    {svc.icons.map(ic => (
                      <span key={ic} className="text-xs opacity-40">{ic}</span>
                    ))}
                  </div>
                </div>
                <h3
                  className="font-display font-bold mb-2"
                  style={{ fontSize: 'clamp(16px,2vw,22px)', color: 'var(--cream)' }}
                >
                  {svc.name}
                </h3>
                <p
                  className="font-sans text-xs leading-relaxed"
                  style={{ color: 'rgba(247,237,216,0.4)', fontSize: 'clamp(10px,1vw,12px)' }}
                >
                  {svc.desc}
                </p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <span className="font-mono text-[9px] tracking-widest" style={{ color: 'rgba(247,237,216,0.2)' }}>
                  FROM
                </span>
                <span className="font-display font-bold" style={{ fontSize: '1.1rem', color: svc.accent }}>
                  {svc.from}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
