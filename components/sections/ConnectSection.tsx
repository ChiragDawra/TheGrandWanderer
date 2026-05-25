'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel   from '@/components/ui/SectionLabel'
import ScrambleText   from '@/components/ui/ScrambleText'
import MagneticButton from '@/components/ui/MagneticButton'

const SOCIALS = [
  { label: 'GitHub',   handle: '@chiragdawra', href: 'https://github.com/chiragdawra',      num: '01' },
  { label: 'LinkedIn', handle: 'chirag-dawra', href: 'https://linkedin.com/in/chiragdawra', num: '02' },
  { label: 'Twitter',  handle: '@chiragdawra', href: 'https://twitter.com/chiragdawra',     num: '03' },
]

export default function ConnectSection() {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText('chiragdawra46@gmail.com').then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section
      className="relative w-full h-full flex flex-col px-8 md:px-14 py-10 overflow-hidden"
      style={{ background: 'var(--ink)' }}
      data-cursor="light"
      aria-label="Contact"
    >
      {/* Warm radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 30% 80%, rgba(232,97,26,0.07) 0%, transparent 70%)' }}
      />
      {/* Top line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, var(--amber), transparent)' }} />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-8 flex-shrink-0">
        <SectionLabel number="04" title="Let's Talk" light />
        <ScrambleText
          text="AVAILABLE WORLDWIDE · FAST RESPONSE"
          className="hidden md:block font-mono text-[10px] tracking-[0.3em]"
          style={{ color: 'rgba(247,237,216,0.2)' }}
        />
      </div>

      {/* Main layout */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-0">

        {/* Left: headline */}
        <div>
          <div className="overflow-hidden mb-2">
            <motion.h2
              className="font-display font-bold leading-none"
              style={{ fontSize: 'clamp(44px,8vw,110px)', color: 'var(--cream)' }}
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              transition={{ duration: 1, ease: [0.22,1,0.36,1] }}
            >
              Let&apos;s
            </motion.h2>
          </div>
          <div className="overflow-hidden mb-8">
            <motion.h2
              className="font-display font-bold leading-none"
              style={{
                fontSize:         'clamp(44px,8vw,110px)',
                WebkitTextStroke: '2px var(--amber)',
                color:            'transparent',
              }}
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              transition={{ delay: 0.12, duration: 1, ease: [0.22,1,0.36,1] }}
            >
              Build.
            </motion.h2>
          </div>

          <motion.p
            className="font-sans text-base leading-relaxed mb-8 max-w-sm"
            style={{ color: 'rgba(247,237,216,0.4)' }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Got a café, restaurant, or creative brand? Tell me what you&apos;re building —
            I&apos;ll tell you exactly how I can help, with no jargon and no pressure.
          </motion.p>

          {/* Availability pill */}
          <motion.div
            className="inline-flex items-center gap-3 border px-4 py-2"
            style={{ borderColor: 'rgba(247,237,216,0.08)' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#28CA41' }} />
            <span className="font-mono text-[10px] tracking-widest" style={{ color: 'rgba(247,237,216,0.4)' }}>
              AVAILABLE FOR NEW PROJECTS
            </span>
          </motion.div>
        </div>

        {/* Right: contact links */}
        <div className="flex flex-col gap-4">

          {/* Primary CTAs */}
          <div className="flex flex-col gap-3">
            {/* Email */}
            <MagneticButton onClick={copy} className="w-full">
              <button
                className="w-full flex items-center justify-between border p-5 group transition-all duration-300 text-left"
                style={{ borderColor: 'rgba(247,237,216,0.08)' }}
              >
                <div>
                  <p className="font-mono text-[9px] tracking-[0.3em] mb-1" style={{ color: 'rgba(247,237,216,0.25)' }}>
                    EMAIL
                  </p>
                  <p className="font-sans text-base" style={{ color: 'var(--cream)' }}>
                    chiragdawra46@gmail.com
                  </p>
                </div>
                <span
                  className="font-mono text-[10px] tracking-widest transition-colors"
                  style={{ color: copied ? '#28CA41' : 'var(--amber)' }}
                >
                  {copied ? 'COPIED ✓' : 'COPY'}
                </span>
              </button>
            </MagneticButton>

            {/* WhatsApp */}
            <MagneticButton className="w-full">
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border p-5 transition-all duration-300"
                style={{ borderColor: 'rgba(247,237,216,0.08)', display: 'flex' }}
              >
                <div>
                  <p className="font-mono text-[9px] tracking-[0.3em] mb-1" style={{ color: 'rgba(247,237,216,0.25)' }}>
                    WHATSAPP
                  </p>
                  <p className="font-sans text-base" style={{ color: 'var(--cream)' }}>
                    Quick chat → faster start
                  </p>
                </div>
                <span className="font-mono text-[10px] tracking-widest" style={{ color: '#25D366' }}>
                  OPEN →
                </span>
              </a>
            </MagneticButton>
          </div>

          {/* Social links */}
          <div className="flex flex-col">
            {SOCIALS.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3 border-b group"
                style={{ borderColor: 'rgba(247,237,216,0.06)' }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[9px]" style={{ color: 'rgba(247,237,216,0.2)' }}>{s.num}</span>
                  <span className="font-sans text-sm group-hover:text-amber transition-colors" style={{ color: 'rgba(247,237,216,0.5)' }}>
                    {s.label}
                  </span>
                </div>
                <span className="font-mono text-[10px]" style={{ color: 'rgba(247,237,216,0.2)' }}>
                  {s.handle} →
                </span>
              </motion.a>
            ))}
          </div>

          {/* Tour complete */}
          <div className="flex items-center gap-4 pt-3">
            <div className="h-px flex-1" style={{ background: 'rgba(247,237,216,0.05)' }} />
            <span className="font-mono text-[9px] tracking-widest" style={{ color: 'rgba(247,237,216,0.15)' }}>
              CHIRAG DAWRA · {new Date().getFullYear()} · WORLDWIDE
            </span>
            <div className="h-px flex-1" style={{ background: 'rgba(247,237,216,0.05)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}
