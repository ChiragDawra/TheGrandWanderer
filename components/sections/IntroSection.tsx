'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel  from '@/components/ui/SectionLabel'
import MagneticButton from '@/components/ui/MagneticButton'
import ScrambleText   from '@/components/ui/ScrambleText'

const ROLES = ['Developer', 'Designer', 'Your Next Hire']

export default function IntroSection() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const id = setInterval(() => setRoleIdx(i => (i + 1) % ROLES.length), 3000)
    return () => clearInterval(id)
  }, [])

  const scrollNext = () => {
    window.scrollBy({ top: window.innerHeight * 1.4, behavior: 'smooth' })
  }

  return (
    <section
      className="relative w-full h-full flex flex-col justify-between px-8 md:px-16 py-12 overflow-hidden"
      style={{ background: 'var(--cream)' }}
      data-cursor="dark"
      aria-label="Introduction"
    >
      {/* Art-deco corners */}
      <CornerDeco position="tl" />
      <CornerDeco position="tr" />
      <CornerDeco position="bl" />
      <CornerDeco position="br" />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between">
        <SectionLabel number="00" title="Available Now" />
        <div className="hidden md:flex items-center gap-6">
          {['Cafés', 'Restaurants', 'Brands', 'Studios'].map((s, i) => (
            <span key={s} className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.3)' }}>
              {String(i + 1).padStart(2, '0')} {s}
            </span>
          ))}
        </div>
        <span className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.3)' }}>
          Rajpura, Punjab · Global
        </span>
      </div>

      {/* Central content */}
      <div className="relative z-10 flex flex-col items-start justify-center flex-1 pt-4 max-w-6xl mx-auto w-full">

        {/* Eyebrow stamp */}
        <motion.div
          className="mb-8 border-2 px-4 py-1 inline-block"
          style={{ borderColor: 'var(--amber)', color: 'var(--amber)' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <ScrambleText
            text="CHIRAG DAWRA · FREELANCE · WORLDWIDE"
            className="font-mono text-[11px] tracking-[0.4em]"
            delay={800}
          />
        </motion.div>

        {/* Name */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            className="font-display font-bold leading-none"
            style={{ fontSize: 'clamp(64px,12vw,160px)', color: 'var(--ink)', letterSpacing: '-0.02em' }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22,1,0.36,1] }}
          >
            Chirag
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1
            className="font-display font-bold leading-none"
            style={{
              fontSize:          'clamp(64px,12vw,160px)',
              WebkitTextStroke:  '2px var(--ink)',
              color:             'transparent',
              letterSpacing:     '-0.02em',
            }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.65, duration: 1, ease: [0.22,1,0.36,1] }}
          >
            Dawra.
          </motion.h1>
        </div>

        {/* Role indicator */}
        <motion.div
          className="flex items-center gap-4 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="w-10 h-px" style={{ background: 'var(--amber)' }} />
          <div className="overflow-hidden h-6">
            {mounted && (
              <motion.span
                key={roleIdx}
                className="block font-sans font-medium text-lg"
                style={{ color: 'var(--amber)' }}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.4, ease: [0.22,1,0.36,1] }}
              >
                {ROLES[roleIdx]}
              </motion.span>
            )}
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="font-sans text-lg md:text-xl max-w-lg leading-relaxed mb-10"
          style={{ color: 'rgba(20,16,8,0.55)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          I build websites that make people walk in. Cafés, restaurants, and creative brands
          that deserve a digital presence as good as their physical one.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex items-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <MagneticButton onClick={scrollNext}>
            <button
              className="group flex items-center gap-3 font-mono text-xs tracking-widest border px-7 py-3 transition-all duration-300"
              style={{ borderColor: 'var(--amber)', color: 'var(--amber)' }}
            >
              SEE MY WORK
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </MagneticButton>

          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.3)' }}>
              5 sections
            </span>
            <span className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.3)' }}>
              scroll to fly →
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="relative z-10 flex items-center justify-between"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
      >
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--amber)' }} />
          <span className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.4)' }}>
            OPEN FOR PROJECTS WORLDWIDE
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.25)' }}>
          ↓ SCROLL TO FLY THROUGH
        </span>
      </motion.div>
    </section>
  )
}

function CornerDeco({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const style: React.CSSProperties = {
    position: 'absolute', width: 40, height: 40, zIndex: 1,
    ...(position === 'tl' ? { top: 20, left: 20 }    : {}),
    ...(position === 'tr' ? { top: 20, right: 20 }   : {}),
    ...(position === 'bl' ? { bottom: 20, left: 20 } : {}),
    ...(position === 'br' ? { bottom: 20, right: 20 }: {}),
  }
  const b = '1px solid rgba(196,154,28,0.4)'
  return (
    <div style={style}>
      <div style={{
        width: '100%', height: '100%',
        borderTop:    position.startsWith('t') ? b : 'none',
        borderBottom: position.startsWith('b') ? b : 'none',
        borderLeft:   position.endsWith('l')   ? b : 'none',
        borderRight:  position.endsWith('r')   ? b : 'none',
      }} />
    </div>
  )
}
