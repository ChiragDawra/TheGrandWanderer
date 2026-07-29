import SectionNav from '@/components/ui/SectionNav'

import Arrival from '@/features/chapters/01-arrival'
import Passport from '@/features/chapters/02-passport'
import ExpeditionMap from '@/features/chapters/03-expedition-map'

import BuildSection from '@/components/sections/BuildSection'
import MasterySection from '@/components/sections/MasterySection'
import ShowcaseSection from '@/components/sections/ShowcaseSection'
import TravelSection from '@/components/sections/TravelSection'
import ConnectSection from '@/components/sections/ConnectSection'

/*
  Server component. Chapters are plain document flow — the 3D camera
  rig that used to own this tree, and the `ssr: false` it forced, are
  both gone.

  Mid-rebuild state. Chapters 01-03 are built to the approved scene
  hierarchy; the sections below them are the old design, still standing
  in until their waves land:

    Wave 2 → MasterySection becomes 04 Workshop
             Build + Showcase merge into 05 Archive
             TravelSection becomes 06 Journal
    Wave 3 → 07 Observatory, ConnectSection becomes 08 Postcard,
             09 Credits
*/
export default function Home() {
  return (
    <>
      <SectionNav />

      <div id="arrival"><Arrival /></div>
      <div id="passport"><Passport /></div>
      <ExpeditionMap />

      {/* ── Awaiting Waves 2-3 ─────────────────────────────────── */}
      <div id="build"    style={{ minHeight: '100vh' }}><BuildSection /></div>
      <div id="mastery"  style={{ minHeight: '100vh' }}><MasterySection /></div>
      <div id="showcase" style={{ minHeight: '100vh' }}><ShowcaseSection /></div>
      <TravelSection />
      <ConnectSection />
    </>
  )
}
