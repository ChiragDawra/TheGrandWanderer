'use client'
import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap  from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import CustomCursor    from '@/components/ui/CustomCursor'
import ProgressBar     from '@/components/ui/ProgressBar'
import SectionNav      from '@/components/ui/SectionNav'
import IntroSection    from '@/components/sections/IntroSection'
import BuildSection    from '@/components/sections/BuildSection'
import MasterySection  from '@/components/sections/MasterySection'
import ShowcaseSection from '@/components/sections/ShowcaseSection'
import TravelSection   from '@/components/sections/TravelSection'
import ConnectSection  from '@/components/sections/ConnectSection'

gsap.registerPlugin(ScrollTrigger)

/*
  ─── 3D XYZ Journey ────────────────────────────────────────────
  Four sections live as flat planes positioned in Z-space, and GSAP
  moves the "world rig" in XYZ as the user scrolls — a true 3D
  camera flythrough through Intro → Build → Mastery → Showcase.

  Wanderer and Connect deliberately render OUTSIDE this rig, as
  normal top-level sections right after it. Wanderer owns its own
  pinned horizontal-drag ScrollTrigger, which cannot be nested
  safely in here: GSAP's pin implementation relies on
  `position: fixed` (captured by this rig's transformed ancestors
  instead of the real viewport) and on inserting its own scroll
  spacer (impossible — this rig's scroll height is a fixed
  constant). Keeping Wanderer top-level preserves its interaction
  fully rather than compromising it to fit inside the rig.

  World Z positions (sections face the camera at z=0):
    Intro:    z = 0
    Build:    z = −2000
    Mastery:  z = −4000
    Showcase: z = −6000
  ───────────────────────────────────────────────────────────────
*/

const Z_STEP = 2000
const SECTIONS = 4

interface TransitionStep {
  rotationX?: number
  rotationZ?: number
  y?: number
  ease: string
}
interface Transition {
  name: string
  mid: TransitionStep
  end: TransitionStep
}

/*
  Each transition is two tweens (mid → end) so velocity stays
  continuous across the pair (they combine into one smooth arc),
  and every transition ends at rotation 0 / y 0 so each section
  arrives perfectly centred in the viewport.
*/
const TRANSITIONS: Transition[] = [
  // Intro → Build: THE DIVE — pitch forward like cresting a hill
  { name: 'DIVE',   mid: { rotationX: 5,          ease: 'sine.in'   }, end: { rotationX: 0, ease: 'sine.out'   } },
  // Build → Mastery: THE BANK — horizon roll, like a plane banking
  { name: 'BANK',   mid: { rotationZ: -8, y: 140,  ease: 'sine.in'   }, end: { rotationZ: 0, y: 0, ease: 'sine.out'   } },
  // Mastery → Showcase: THE PLUNGE — steep nose-down + genuine drop, then catch yourself
  { name: 'PLUNGE', mid: { rotationX: 11, y: -420, ease: 'power2.in' }, end: { rotationX: 0, y: 0, ease: 'power2.out' } },
]

export default function Portfolio() {
  const journeyRef = useRef<HTMLDivElement>(null)
  const worldRef   = useRef<HTMLDivElement>(null)

  // Resolved synchronously (this component only ever renders client-side,
  // it's dynamically imported with ssr:false) so there's no flash of the
  // wrong layout. Reduced-motion and coarse-pointer (touch/mobile) both get
  // the same flat, non-scroll-jacked fallback — sticky + perspective +
  // preserve-3d + scrub is high-risk specifically on mobile Safari.
  const [use3D] = useState(() => {
    if (typeof window === 'undefined') return true
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse  = window.matchMedia('(pointer: coarse)').matches
    return !reduced && !coarse
  })

  useEffect(() => {
    if (!use3D) return

    /* ── Lenis ── */
    const lenis = new Lenis({ duration: 1.4, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const ticker = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    /* ── 3D Journey timeline ── */
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger:             journeyRef.current,
          start:               'top top',
          end:                 'bottom bottom',
          scrub:               1.4,
          invalidateOnRefresh: true,
          // Only pay the compositing cost of a 3D layer while the rig is
          // actually in play, not for the whole page lifetime.
          onEnter:     () => { if (worldRef.current) worldRef.current.style.willChange = 'transform' },
          onEnterBack: () => { if (worldRef.current) worldRef.current.style.willChange = 'transform' },
          onLeave:     () => { if (worldRef.current) worldRef.current.style.willChange = 'auto' },
          onLeaveBack: () => { if (worldRef.current) worldRef.current.style.willChange = 'auto' },
        },
      })

      TRANSITIONS.forEach((t, i) => {
        const baseZ = i * Z_STEP
        tl.to(worldRef.current, { ...t.mid, z: baseZ + Z_STEP / 2 })
          .to(worldRef.current, { ...t.end, z: baseZ + Z_STEP })
      })
    }, journeyRef)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(ticker)
      ctx.revert()
    }
  }, [use3D])

  if (!use3D) {
    return (
      <>
        <CustomCursor />
        <ProgressBar />
        <SectionNav />
        <div id="sec-intro"    style={{ minHeight: '100vh' }}><IntroSection /></div>
        <div id="sec-build"    style={{ minHeight: '100vh' }}><BuildSection /></div>
        <div id="sec-mastery"  style={{ minHeight: '100vh' }}><MasterySection /></div>
        <div id="sec-showcase" style={{ minHeight: '100vh' }}><ShowcaseSection /></div>
        <TravelSection />
        <ConnectSection />
      </>
    )
  }

  return (
    <>
      <CustomCursor />
      <ProgressBar />
      <SectionNav />

      {/*
        Journey scroll container.
        Height = SECTIONS × ~160vh gives ~160vh scroll per section.
        Sticky inner = the actual 3D viewport.
      */}
      <div
        ref={journeyRef}
        id="journey"
        style={{ height: `${SECTIONS * 160}vh`, position: 'relative' }}
      >
        {/* ── Sticky 3D viewport ── */}
        <div
          style={{
            position:          'sticky',
            top:               0,
            height:            '100vh',
            overflow:          'hidden',
            perspective:       '1200px',
            perspectiveOrigin: '50% 50%',
            background:        '#060504',
          }}
        >
          {/* ── World / camera rig ── */}
          <div
            ref={worldRef}
            style={{
              position:      'absolute',
              inset:         0,
              transformStyle:'preserve-3d',
              willChange:    'auto',
            }}
          >
            {/* Atmospheric depth — receding frames */}
            <AtmosphereLayer totalDepth={Z_STEP * (SECTIONS - 1)} />

            {/* ── Section planes in 3D space ── */}
            {Array.from({ length: SECTIONS }).map((_, i) => (
              <div
                key={i}
                style={{
                  position:          'absolute',
                  top:               0,
                  left:              0,
                  width:             '100vw',
                  height:            '100vh',
                  transform:         `translateZ(${-i * Z_STEP}px)`,
                  backfaceVisibility:'hidden',
                  transformStyle:    'flat',
                }}
              >
                {i === 0 && <IntroSection />}
                {i === 1 && <BuildSection />}
                {i === 2 && <MasterySection />}
                {i === 3 && <ShowcaseSection />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Wanderer + Connect: normal flow, outside the rig (see note above) ── */}
      <TravelSection />
      <ConnectSection />
    </>
  )
}

/* ── Atmosphere: receding frames + star-points ──────────────── */
function AtmosphereLayer({ totalDepth }: { totalDepth: number }) {
  // Lower-power devices get roughly half the layer count — each frame/dot is
  // an absolutely-positioned, independently-transformed div under
  // preserve-3d, so this is a paint/composite cost, not a per-frame JS cost.
  const lowPower   = typeof navigator !== 'undefined' && (navigator.hardwareConcurrency ?? 8) <= 4
  const frameCount = lowPower ? 9  : 18
  const dotCount   = lowPower ? 15 : 30
  const spacing    = totalDepth / frameCount

  return (
    <>
      {/* Receding border frames */}
      {Array.from({ length: frameCount }).map((_, i) => {
        const d = i / frameCount
        return (
          <div
            key={`frame-${i}`}
            style={{
              position:   'absolute',
              top:        '50%',
              left:       '50%',
              width:      `${78 + d * 12}vw`,
              height:     `${78 + d * 12}vh`,
              marginLeft: `-${39 + d * 6}vw`,
              marginTop:  `-${39 + d * 6}vh`,
              border:     `1px solid rgba(232,97,26,${Math.max(0, 0.055 - d * 0.042)})`,
              transform:  `translateZ(${-i * spacing}px)`,
              pointerEvents: 'none',
            }}
          />
        )
      })}

      {/* Floating gold star-points */}
      {Array.from({ length: dotCount }).map((_, i) => (
        <div
          key={`dot-${i}`}
          style={{
            position:      'absolute',
            top:           `${8 + (i * 37 + i * 13) % 84}%`,
            left:          `${4 + (i * 53 + i * 7)  % 92}%`,
            width:         i % 3 === 0 ? 2 : 1,
            height:        i % 3 === 0 ? 2 : 1,
            borderRadius:  '50%',
            background:    i % 4 === 0 ? 'rgba(196,154,28,0.5)' : 'rgba(247,237,216,0.2)',
            transform:     `translateZ(${-(i * (totalDepth / dotCount))}px)`,
            pointerEvents: 'none',
          }}
        />
      ))}
    </>
  )
}
