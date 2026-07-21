'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import SectionLabel from '@/components/ui/SectionLabel'

gsap.registerPlugin(ScrollTrigger)

const DESTINATIONS = [
  {
    num:     '01',
    name:    'Manali',
    region:  'Himachal Pradesh, India',
    lat:     '32.2432° N',
    lon:     '77.1892° E',
    note:    'Where the mountains make you feel small in the best possible way. The kind of silence that rewrites you.',
    tag:     'ALTITUDE · SOLITUDE',
    year:    '2023',
    temp:    '−8°C',
    bg:      'linear-gradient(135deg, #1A2744 0%, #2D4A7A 60%, #1A3060 100%)',
    accent:  '#F5E642',
  },
  {
    num:     '02',
    name:    'Goa',
    region:  'West Coast, India',
    lat:     '15.2993° N',
    lon:     '74.1240° E',
    note:    'Portuguese tiles, feni at sunset, and the kind of laziness that feels earned. Creativity likes humidity.',
    tag:     'COAST · CULTURE',
    year:    '2022',
    temp:    '32°C',
    bg:      'linear-gradient(135deg, #8B4513 0%, #D2691E 50%, #A0522D 100%)',
    accent:  '#F7EDD8',
  },
  {
    num:     '03',
    name:    'Jaipur',
    region:  'Rajasthan, India',
    lat:     '26.9124° N',
    lon:     '75.7873° E',
    note:    'Pink walls that turn gold at 5pm. A city where every corner looks like a painting someone forgot to hang.',
    tag:     'HERITAGE · COLOUR',
    year:    '2024',
    temp:    '28°C',
    bg:      'linear-gradient(135deg, #7B2D3E 0%, #C2574F 50%, #8B3A4A 100%)',
    accent:  '#F5E642',
  },
  {
    num:     '04',
    name:    'Mumbai',
    region:  'Maharashtra, India',
    lat:     '19.0760° N',
    lon:     '72.8777° E',
    note:    'A city that never lets you slow down long enough to doubt yourself. The chaos is the creative brief.',
    tag:     'ENERGY · AMBITION',
    year:    '2023',
    temp:    '35°C',
    bg:      'linear-gradient(135deg, #1C1C2E 0%, #2D2D44 50%, #1A1A30 100%)',
    accent:  '#E8611A',
  },
  {
    num:     '05',
    name:    'Next Stop?',
    region:  'TBD · Somewhere new',
    lat:     '??° N',
    lon:     '??° E',
    note:    'The next page is always blank. I go to places to collect feelings I haven\'t named yet.',
    tag:     'UNKNOWN · UPCOMING',
    year:    '2025',
    temp:    '?°C',
    bg:      'linear-gradient(135deg, #0F1825 0%, #1A2744 50%, #111C2B 100%)',
    accent:  '#C49A1C',
  },
]

export default function TravelSection() {
  const wrapRef  = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse  = window.matchMedia('(pointer: coarse)').matches
    // Pin-and-drag scroll-jacking is high-risk on touch/mobile Safari and must
    // respect reduced-motion — both fall back to native horizontal scroll below.
    setPinned(!reduced && !coarse)
  }, [])

  useEffect(() => {
    if (!pinned || !wrapRef.current || !trackRef.current) return

    const ctx = gsap.context(() => {
      const totalScroll = trackRef.current!.scrollWidth - window.innerWidth

      gsap.to(trackRef.current, {
        x:    -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          pin:     true,
          scrub:   0.8,
          end:     () => `+=${totalScroll}`,
          invalidateOnRefresh: true,
        },
      })
    }, wrapRef)

    return () => ctx.revert()
  }, [pinned])

  return (
    <div
      ref={wrapRef}
      id="travel"
      className={pinned ? 'overflow-hidden' : 'overflow-x-auto snap-x snap-mandatory'}
    >
      <div
        ref={trackRef}
        className="flex"
        style={{ width: pinned ? `${(DESTINATIONS.length + 1) * 100}vw` : 'max-content', height: '100vh' }}
      >
        {/* Intro panel */}
        <div
          className="relative flex-shrink-0 flex flex-col justify-between px-10 md:px-16 py-12 snap-start"
          style={{ width: '100vw', height: '100vh', background: 'var(--parch)' }}
          data-cursor="dark"
        >
          {/* Vintage map lines */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#141008" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Compass rose */}
          <div
            className="absolute right-16 bottom-16 opacity-[0.06]"
            style={{ fontSize: '180px', color: 'var(--ink)', userSelect: 'none' }}
            aria-hidden
          >
            ✦
          </div>

          <div className="relative z-10 flex items-center justify-between">
            <SectionLabel number="04" title="The Atlas" />
            <span className="hidden md:block font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.3)' }}>
              {pinned ? 'SCROLL TO EXPLORE →' : 'SWIPE TO EXPLORE →'}
            </span>
          </div>

          <div className="relative z-10 flex-1 flex flex-col justify-center">
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="font-mono text-[11px] tracking-[0.5em]" style={{ color: 'var(--amber)' }}>
                MOVE · FEEL · REMEMBER
              </span>
            </motion.div>

            <div className="overflow-hidden mb-2">
              <motion.h2
                className="font-display font-bold leading-none"
                style={{ fontSize: 'clamp(56px, 10vw, 140px)', color: 'var(--ink)' }}
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                Places
              </motion.h2>
            </div>
            <div className="overflow-hidden mb-10">
              <motion.h2
                className="font-display font-bold leading-none"
                style={{
                  fontSize: 'clamp(56px, 10vw, 140px)',
                  WebkitTextStroke: '2px var(--ink)',
                  color: 'transparent',
                }}
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                & Feelings.
              </motion.h2>
            </div>

            <motion.p
              className="font-sans text-lg max-w-md leading-relaxed"
              style={{ color: 'rgba(20,16,8,0.5)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              I don&apos;t travel to see things. I travel to become someone slightly different — even
              for a weekend. It&apos;s the whole reason this site is called The Grand Wanderer.
            </motion.p>
          </div>

          <div className="relative z-10 h-px w-full" style={{ background: 'rgba(20,16,8,0.1)' }} />
        </div>

        {/* Destination panels */}
        {DESTINATIONS.map((d, idx) => (
          <DestCard key={d.num} dest={d} index={idx} snap={!pinned} />
        ))}
      </div>
    </div>
  )
}

function DestCard({ dest: d, index, snap }: { dest: typeof DESTINATIONS[0]; index: number; snap: boolean }) {
  return (
    <div
      className={`relative flex-shrink-0 flex flex-col justify-between px-10 md:px-14 py-12 overflow-hidden ${snap ? 'snap-start' : ''}`}
      style={{ width: '100vw', height: '100vh', background: d.bg }}
      data-cursor="light"
    >
      {/* Latitude/longitude watermark */}
      <div
        className="absolute inset-0 flex flex-col items-end justify-center pr-10 select-none pointer-events-none"
        style={{ opacity: 0.04 }}
      >
        <span className="font-mono text-[120px] font-bold leading-none" style={{ color: '#fff' }}>
          {d.lat.split('°')[0]}°
        </span>
        <span className="font-mono text-[80px] font-bold leading-none" style={{ color: '#fff' }}>
          {d.lon.split('°')[0]}°
        </span>
      </div>

      {/* Vintage stamp border */}
      <div
        className="absolute inset-4 border opacity-10"
        style={{ borderColor: d.accent, borderStyle: 'dashed' }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between">
        <span className="font-mono text-[10px] tracking-[0.4em]" style={{ color: `${d.accent}88` }}>
          {d.tag}
        </span>
        <div className="text-right">
          <span className="font-mono text-[10px] tracking-widest" style={{ color: `${d.accent}66` }}>
            {d.year}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-xl">
        {/* Number */}
        <div className="flex items-center gap-4 mb-8">
          <span className="font-mono text-[10px] tracking-widest" style={{ color: d.accent }}>
            {d.num}
          </span>
          <div className="flex-1 h-px" style={{ background: `${d.accent}33` }} />
          <span className="font-mono text-[10px] tracking-widest" style={{ color: `${d.accent}55` }}>
            {d.temp}
          </span>
        </div>

        <motion.h3
          className="font-display font-bold leading-none mb-2"
          style={{ fontSize: 'clamp(48px, 8vw, 110px)', color: '#fff' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {d.name}
        </motion.h3>

        <motion.p
          className="font-mono text-[11px] tracking-[0.35em] mb-8"
          style={{ color: `${d.accent}99` }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {d.region}
        </motion.p>

        {/* Coordinates */}
        <div className="flex gap-6 mb-8">
          <div>
            <p className="font-mono text-[9px] tracking-widest mb-1" style={{ color: `${d.accent}55` }}>LAT</p>
            <p className="font-mono text-sm" style={{ color: `${d.accent}88` }}>{d.lat}</p>
          </div>
          <div>
            <p className="font-mono text-[9px] tracking-widest mb-1" style={{ color: `${d.accent}55` }}>LON</p>
            <p className="font-mono text-sm" style={{ color: `${d.accent}88` }}>{d.lon}</p>
          </div>
        </div>

        <motion.p
          className="font-sans text-base md:text-lg leading-relaxed max-w-md italic"
          style={{ color: 'rgba(255,255,255,0.55)' }}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          &ldquo;{d.note}&rdquo;
        </motion.p>
      </div>

      {/* Bottom */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full" style={{ background: d.accent }} />
          <span className="font-mono text-[10px] tracking-widest" style={{ color: `${d.accent}55` }}>
            {d.name.toUpperCase()}
          </span>
        </div>
        <span className="font-mono text-[9px] tracking-widest" style={{ color: 'rgba(255,255,255,0.15)' }}>
          {index + 1} / {DESTINATIONS.length}
        </span>
      </div>
    </div>
  )
}
