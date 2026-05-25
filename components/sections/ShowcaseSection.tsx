'use client'
import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import ScrambleText from '@/components/ui/ScrambleText'

export default function ShowcaseSection() {
  return (
    <section
      className="relative w-full h-full flex flex-col px-8 md:px-14 py-10 overflow-hidden"
      style={{ background: 'var(--parch)' }}
      data-cursor="dark"
      aria-label="Showcase"
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #141008 1px, transparent 1px)',
          backgroundSize:  '28px 28px',
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between mb-6 flex-shrink-0">
        <SectionLabel number="03" title="The Demo" />
        <ScrambleText
          text="WHAT YOUR CAFÉ COULD LOOK LIKE"
          className="hidden md:block font-mono text-[10px] tracking-[0.3em]"
          style={{ color: 'rgba(20,16,8,0.3)' }}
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
            transition={{ duration: 0.7 }}
          >
            <span className="font-mono text-[10px] tracking-[0.4em]" style={{ color: 'var(--amber)' }}>
              LIVE CONCEPT
            </span>
          </motion.div>

          <div className="overflow-hidden mb-2">
            <motion.h2
              className="font-display font-bold leading-tight"
              style={{ fontSize: 'clamp(28px,4.5vw,62px)', color: 'var(--ink)' }}
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              transition={{ duration: 0.9, ease: [0.22,1,0.36,1] }}
            >
              This could be
            </motion.h2>
          </div>
          <div className="overflow-hidden mb-6">
            <motion.h2
              className="font-display font-bold leading-tight"
              style={{
                fontSize:         'clamp(28px,4.5vw,62px)',
                WebkitTextStroke: '1.5px var(--ink)',
                color:            'transparent',
              }}
              initial={{ y: '100%' }}
              whileInView={{ y: 0 }}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.22,1,0.36,1] }}
            >
              your café.
            </motion.h2>
          </div>

          <motion.p
            className="font-sans text-sm leading-relaxed mb-6 max-w-xs"
            style={{ color: 'rgba(20,16,8,0.5)' }}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            &ldquo;Brûlé&rdquo; is a concept I built to show exactly what&apos;s possible.
            Mobile-first, fast-loading, reservation-ready — delivered in under 2 weeks.
          </motion.p>

          <motion.div
            className="flex flex-col gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            {[
              'Custom domain setup included',
              'Mobile-first, Google-optimised',
              'CMS so you update it yourself',
              'Delivered in 7–14 days',
            ].map(item => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full" style={{ background: 'var(--amber)' }} />
                <span className="font-mono text-[10px] tracking-wide" style={{ color: 'rgba(20,16,8,0.55)' }}>
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: browser mockup */}
        <div className="lg:col-span-3 flex items-center justify-center">
          <motion.div
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22,1,0.36,1] }}
          >
            <BrowserMockup />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ── The mini café website inside a browser frame ─────────────── */
function BrowserMockup() {
  return (
    <div
      className="w-full overflow-hidden"
      style={{
        borderRadius: 10,
        boxShadow:    '0 40px 100px rgba(20,16,8,0.25), 0 0 0 1px rgba(20,16,8,0.08)',
      }}
    >
      {/* Browser chrome */}
      <div
        style={{
          background:    '#1E1E1E',
          height:        36,
          display:       'flex',
          alignItems:    'center',
          padding:       '0 14px',
          gap:           6,
          flexShrink:    0,
        }}
      >
        {/* Traffic lights */}
        {['#FF5F57','#FFBD2E','#28CA41'].map(c => (
          <div key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, flexShrink: 0 }} />
        ))}
        {/* URL bar */}
        <div
          style={{
            flex:           1,
            marginLeft:     10,
            background:     '#2A2A2A',
            borderRadius:   4,
            height:         22,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: 'rgba(255,255,255,0.35)' }}>
            brule.coffee
          </span>
        </div>
      </div>

      {/* Website content */}
      <div style={{ background: '#100A04', minHeight: 380 }}>

        {/* Nav */}
        <nav
          style={{
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'space-between',
            padding:        '14px 28px',
            borderBottom:   '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <span style={{ fontFamily: 'serif', fontSize: 16, color: '#F7EDD8', letterSpacing: '0.15em', fontWeight: 700 }}>
            BRÛLÉ
          </span>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Menu', 'Reserve', 'Story'].map(n => (
              <span key={n} style={{ fontFamily: 'monospace', fontSize: 9, color: 'rgba(247,237,216,0.4)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                {n}
              </span>
            ))}
          </div>
        </nav>

        {/* Hero */}
        <div
          style={{
            padding:    '40px 28px 28px',
            background: 'linear-gradient(135deg, #100A04 0%, #1C1007 60%, #0E0804 100%)',
            position:   'relative',
            overflow:   'hidden',
          }}
        >
          {/* Grain overlay */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.04, backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'1\'/%3E%3C/svg%3E")', backgroundSize: '128px' }} />

          <div style={{ marginBottom: 6 }}>
            <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(196,154,28,0.8)', letterSpacing: '0.4em', textTransform: 'uppercase' }}>
              Specialty Roastery · Berlin
            </span>
          </div>
          <h1 style={{ fontFamily: 'serif', fontSize: 'clamp(20px,3vw,34px)', color: '#F7EDD8', lineHeight: 1.1, marginBottom: 12, fontWeight: 700 }}>
            Where Every Cup<br />Tells a Story.
          </h1>
          <p style={{ fontFamily: 'sans-serif', fontSize: 11, color: 'rgba(247,237,216,0.45)', lineHeight: 1.6, maxWidth: 280, marginBottom: 18 }}>
            Single-origin beans, roasted to order. From our small roastery in Mitte to your morning ritual.
          </p>

          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{ fontFamily: 'monospace', fontSize: 9, background: '#C49A1C', color: '#100A04', padding: '7px 16px', letterSpacing: '0.2em', border: 'none', cursor: 'pointer' }}>
              EXPLORE MENU
            </button>
            <button style={{ fontFamily: 'monospace', fontSize: 9, background: 'transparent', color: 'rgba(247,237,216,0.6)', padding: '7px 16px', letterSpacing: '0.2em', border: '1px solid rgba(247,237,216,0.15)', cursor: 'pointer' }}>
              RESERVE
            </button>
          </div>
        </div>

        {/* Menu preview strip */}
        <div
          style={{
            display:    'flex',
            background: '#0E0804',
            borderTop:  '1px solid rgba(255,255,255,0.04)',
          }}
        >
          {[
            { origin: 'ETHIOPIAN', name: 'Yirgacheffe', note: 'Blueberry · Jasmine', price: '€4.20' },
            { origin: 'COLOMBIAN', name: 'Huila Region', note: 'Caramel · Almond', price: '€3.80' },
            { origin: 'JAPANESE',  name: 'Kyoto Blend',  note: 'Cherry · Dark Choc', price: '€4.50' },
          ].map((item, i) => (
            <div
              key={item.name}
              style={{
                flex:        1,
                padding:     '14px 18px',
                borderRight: i < 2 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}
            >
              <p style={{ fontFamily: 'monospace', fontSize: 7, color: 'rgba(196,154,28,0.7)', letterSpacing: '0.3em', marginBottom: 4 }}>
                {item.origin}
              </p>
              <p style={{ fontFamily: 'serif', fontSize: 11, color: '#F7EDD8', marginBottom: 2 }}>
                {item.name}
              </p>
              <p style={{ fontFamily: 'sans-serif', fontSize: 9, color: 'rgba(247,237,216,0.3)', marginBottom: 6 }}>
                {item.note}
              </p>
              <p style={{ fontFamily: 'monospace', fontSize: 10, color: '#C49A1C' }}>
                {item.price}
              </p>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div style={{ padding: '10px 28px', background: '#0C0803', borderTop: '1px solid rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'serif', fontSize: 11, color: 'rgba(247,237,216,0.3)', letterSpacing: '0.1em' }}>BRÛLÉ</span>
          <span style={{ fontFamily: 'monospace', fontSize: 8, color: 'rgba(247,237,216,0.15)', letterSpacing: '0.2em' }}>CONCEPT BY CHIRAG DAWRA</span>
        </div>
      </div>
    </div>
  )
}
