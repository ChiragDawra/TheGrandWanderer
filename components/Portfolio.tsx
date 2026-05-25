'use client'
import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap  from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import CustomCursor   from '@/components/ui/CustomCursor'
import ProgressBar    from '@/components/ui/ProgressBar'
import SectionNav     from '@/components/ui/SectionNav'
import IntroSection   from '@/components/sections/IntroSection'
import BuildSection   from '@/components/sections/BuildSection'
import ServicesSection from '@/components/sections/ServicesSection'
import ShowcaseSection from '@/components/sections/ShowcaseSection'
import ConnectSection  from '@/components/sections/ConnectSection'

gsap.registerPlugin(ScrollTrigger)

/*
  ─── 3D XYZ Journey ────────────────────────────────────────────
  Sections live as flat planes positioned in Z-space.
  GSAP moves the "world rig" in XYZ as the user scrolls —
  creating a true 3D camera flythrough.

  World Z positions (sections face the camera at z=0):
    Intro:    z = 0
    Build:    z = −2000
    Services: z = −4000
    Showcase: z = −6000
    Connect:  z = −8000

  Camera path (world rig GSAP animation = opposite of camera):
    0   → 2000  : fly into Build     (slight X curve)
    2000→ 4000  : fly into Services  (bank left + Y lift)
    4000→ 6000  : fly into Showcase  (bank right + Y dip)
    6000→ 8000  : fly into Connect   (Y rise, straighten)
  ───────────────────────────────────────────────────────────────
*/

const Z_STEP = 2000
const SECTIONS = 5

export default function Portfolio() {
  const journeyRef = useRef<HTMLDivElement>(null)
  const worldRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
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
          scrub:               1.4,          // responsive but smooth
          invalidateOnRefresh: true,
        },
      })

      /*
        Four completely different transition characters.
        All use ROTATION (not translation) so the scene never
        pans off-axis — no "zoom into corner" artefact.

        Matching sine.in / sine.out pairs across each two-step
        transition keeps velocity continuous at the midpoint
        (combined they form a perfect sine.inOut arc).

        Each transition ends at rotation 0, y 0 so every section
        arrives perfectly centred in the viewport.

        ① THE DIVE    – pitch forward (rotationX) like cresting a hill
        ② THE BANK    – horizon roll (rotationZ) like a plane banking
        ③ THE PLUNGE  – steep nose-down + vertical drop (rotationX + y)
        ④ THE ASCENT  – nose-up + vertical rise, slow and grand
      */

      // ① Intro → Build: THE DIVE
      //   Camera pitches nose-down (world rotates top-away),
      //   horizon rises, then levels out cleanly.
      tl.to(worldRef.current, { z: 1000, rotationX:  5,  ease: 'sine.in'  })
        .to(worldRef.current, { z: 2000, rotationX:  0,  ease: 'sine.out' })

      // ② Build → Services: THE BANK
      //   Horizon rolls to one side like an airplane banking —
      //   combined rotationZ + subtle Y drift, no lateral pan.
        .to(worldRef.current, { z: 3000, rotationZ: -8, y:  140, ease: 'sine.in'  })
        .to(worldRef.current, { z: 4000, rotationZ:  0, y:    0, ease: 'sine.out' })

      // ③ Services → Showcase: THE PLUNGE
      //   Steep rotationX (nose hard down) paired with a genuine
      //   Y-axis drop, then pulls back level — feels like falling
      //   forward then catching yourself.
        .to(worldRef.current, { z: 5000, rotationX: 11, y: -420, ease: 'power2.in'  })
        .to(worldRef.current, { z: 6000, rotationX:  0, y:    0, ease: 'power2.out' })

      // ④ Showcase → Connect: THE ASCENT
      //   Nose rises (rotationX negative), world lifts on Y,
      //   then settles with a heavier deceleration — majestic, final.
        .to(worldRef.current, { z: 7000, rotationX: -9, y:  480, ease: 'power3.in'  })
        .to(worldRef.current, { z: 8000, rotationX:  0, y:    0, ease: 'power3.out' })

    }, journeyRef)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(ticker)
      ctx.revert()
    }
  }, [])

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
              willChange:    'transform',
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
                {i === 2 && <ServicesSection />}
                {i === 3 && <ShowcaseSection />}
                {i === 4 && <ConnectSection />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

/* ── Atmosphere: receding frames + star-points ──────────────── */
function AtmosphereLayer({ totalDepth }: { totalDepth: number }) {
  const frameCount = 18
  const dotCount   = 30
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
