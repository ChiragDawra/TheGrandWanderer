'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

const GENRES = [
  { name: 'Indie / Alternative',  pct: 88, color: '#E8611A' },
  { name: 'Electronic / Synth',   pct: 76, color: '#F5E642' },
  { name: 'Jazz & Soul',          pct: 62, color: '#C49A1C' },
  { name: 'Ambient / Cinematic',  pct: 70, color: '#5C7A6A' },
]

const ARTISTS = [
  'Arctic Monkeys', 'Bon Iver', 'Tame Impala', 'Radiohead',
  'Nick Drake',     'Khruangbin', 'Brian Eno',  'LCD Soundsystem',
]

const TRACKS = [
  { title: 'Do I Wanna Know?',     artist: 'Arctic Monkeys', dur: '4:32' },
  { title: 'Skinny Love',          artist: 'Bon Iver',       dur: '3:57' },
  { title: 'The Less I Know The Better', artist: 'Tame Impala',  dur: '3:36' },
  { title: 'Karma Police',         artist: 'Radiohead',      dur: '4:21' },
  { title: 'Flora',                artist: 'Nick Drake',     dur: '3:04' },
]

export default function SoundSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [active, setActive] = useState<number | null>(null)

  /* Canvas waveform — pure CSS-driven, no audio API */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frame: number
    let t = 0

    const resize = () => {
      canvas.width  = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      t += 0.012
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const bars   = 80
      const w      = canvas.width / bars
      const mid    = canvas.height / 2
      const maxH   = canvas.height * 0.42

      for (let i = 0; i < bars; i++) {
        const x    = i * w
        const freq = (Math.sin(i * 0.18 + t) + Math.sin(i * 0.07 - t * 1.3)) * 0.5
        const h    = Math.abs(freq) * maxH + 4
        const hue  = (i / bars) * 40 + 20

        ctx.fillStyle = `hsla(${hue}, 80%, 55%, ${0.15 + Math.abs(freq) * 0.4})`
        ctx.fillRect(x + 1, mid - h, w - 2, h * 2)
      }

      frame = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section
      id="sound"
      data-cursor="dark"
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: 'var(--cream)' }}
      aria-label="Sound"
    >
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, #141008 1px, transparent 1px)',
          backgroundSize:  '24px 24px',
        }}
      />

      {/* Waveform canvas */}
      <canvas
        ref={canvasRef}
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '40%', opacity: 0.8 }}
      />

      {/* Main layout */}
      <div className="relative z-10 flex flex-col min-h-screen px-8 md:px-16 py-12">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-16">
          <SectionLabel number="02" title="The Record Room" />
          <span className="hidden md:block font-mono text-[10px] tracking-widest" style={{ color: 'rgba(20,16,8,0.3)' }}>
            WHAT&apos;S PLAYING IN MY HEAD
          </span>
        </div>

        {/* Two-column layout */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: vinyl + heading */}
          <div className="flex flex-col items-start">
            {/* Vinyl record */}
            <div className="relative mb-10 self-center lg:self-start">
              <motion.div
                className="relative"
                style={{ width: 240, height: 240 }}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
              >
                {/* Outer groove */}
                <div
                  className="absolute inset-0 rounded-full animate-spin-slow"
                  style={{
                    background: 'conic-gradient(from 0deg, #1a1a1a 0%, #2a2a2a 10%, #1a1a1a 20%, #2a2a2a 30%, #1a1a1a 40%, #2a2a2a 50%, #1a1a1a 60%, #2a2a2a 70%, #1a1a1a 80%, #2a2a2a 90%, #1a1a1a 100%)',
                    boxShadow: '0 0 60px rgba(232,97,26,0.15)',
                  }}
                />
                {/* Label */}
                <div
                  className="absolute inset-0 m-auto rounded-full flex items-center justify-center"
                  style={{
                    width:      90,
                    height:     90,
                    top:        '50%',
                    left:       '50%',
                    transform:  'translate(-50%, -50%)',
                    background: 'var(--amber)',
                  }}
                >
                  <span className="font-mono text-[8px] tracking-[0.3em] text-center" style={{ color: 'var(--cream)' }}>
                    CHIRAG<br />RECORDS
                  </span>
                </div>
                {/* Center hole */}
                <div
                  className="absolute rounded-full"
                  style={{
                    width: 10, height: 10,
                    top: '50%', left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: '#000',
                  }}
                />
                {/* Groove rings */}
                {[60, 90, 112].map(r => (
                  <div
                    key={r}
                    className="absolute rounded-full border border-white/5"
                    style={{ width: r*2, height: r*2, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                  />
                ))}
              </motion.div>

              {/* Tonearm */}
              <div
                className="absolute"
                style={{
                  width:      2,
                  height:     120,
                  background: 'linear-gradient(180deg, var(--ink), transparent)',
                  top:        -20,
                  right:      -20,
                  transformOrigin: 'top center',
                  transform:  'rotate(25deg)',
                  opacity:    0.5,
                }}
              />
            </div>

            {/* Heading */}
            <div className="overflow-hidden mb-3">
              <motion.h2
                className="font-display font-bold leading-none"
                style={{ fontSize: 'clamp(48px, 9vw, 120px)', color: 'var(--ink)' }}
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                Sound
              </motion.h2>
            </div>
            <div className="overflow-hidden mb-8">
              <motion.h2
                className="font-display font-bold leading-none"
                style={{
                  fontSize: 'clamp(48px, 9vw, 120px)',
                  WebkitTextStroke: '2px var(--ink)',
                  color: 'transparent',
                }}
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                transition={{ delay: 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                & Soul.
              </motion.h2>
            </div>

            <motion.p
              className="font-sans text-base md:text-lg max-w-sm leading-relaxed"
              style={{ color: 'rgba(20,16,8,0.5)' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              Music is the architecture I can&apos;t code. Every song is a blueprint for a mood I&apos;m trying to reach.
            </motion.p>
          </div>

          {/* Right: genres + tracks */}
          <div className="flex flex-col gap-8">
            {/* Genre bars */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-mono text-[10px] tracking-[0.4em] mb-6" style={{ color: 'rgba(20,16,8,0.35)' }}>
                LISTENING LANDSCAPE
              </p>
              <div className="flex flex-col gap-4">
                {GENRES.map((g, i) => (
                  <div key={g.name}>
                    <div className="flex justify-between mb-1">
                      <span className="font-sans text-sm" style={{ color: 'rgba(20,16,8,0.7)' }}>{g.name}</span>
                      <span className="font-mono text-[10px]" style={{ color: 'rgba(20,16,8,0.35)' }}>{g.pct}%</span>
                    </div>
                    <div className="w-full h-[2px]" style={{ background: 'rgba(20,16,8,0.08)' }}>
                      <motion.div
                        className="h-full"
                        style={{ background: g.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${g.pct}%` }}
                        transition={{ delay: i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tracklist */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <p className="font-mono text-[10px] tracking-[0.4em] mb-4" style={{ color: 'rgba(20,16,8,0.35)' }}>
                CURRENT ROTATION
              </p>
              <div className="flex flex-col">
                {TRACKS.map((t, i) => (
                  <button
                    key={t.title}
                    onClick={() => setActive(active === i ? null : i)}
                    className="flex items-center gap-4 py-3 border-b text-left group transition-all duration-200"
                    style={{ borderColor: 'rgba(20,16,8,0.08)' }}
                  >
                    <span
                      className="font-mono text-[10px] w-5 flex-shrink-0 transition-colors"
                      style={{ color: active === i ? 'var(--amber)' : 'rgba(20,16,8,0.25)' }}
                    >
                      {active === i ? '▶' : String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-sans text-sm truncate" style={{ color: active === i ? 'var(--amber)' : 'rgba(20,16,8,0.75)' }}>
                        {t.title}
                      </p>
                      <p className="font-mono text-[10px] truncate" style={{ color: 'rgba(20,16,8,0.35)' }}>
                        {t.artist}
                      </p>
                    </div>
                    <span className="font-mono text-[10px]" style={{ color: 'rgba(20,16,8,0.3)' }}>
                      {t.dur}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Artist cloud */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <p className="font-mono text-[10px] tracking-[0.4em] mb-4" style={{ color: 'rgba(20,16,8,0.35)' }}>
                WHO I RETURN TO
              </p>
              <div className="flex flex-wrap gap-2">
                {ARTISTS.map(a => (
                  <span
                    key={a}
                    className="font-mono text-[10px] tracking-wider border px-3 py-1"
                    style={{ borderColor: 'rgba(20,16,8,0.12)', color: 'rgba(20,16,8,0.5)' }}
                  >
                    {a}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
