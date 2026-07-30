import SectionNav from '@/components/ui/SectionNav'

import Arrival from '@/features/chapters/01-arrival'
import Passport from '@/features/chapters/02-passport'
import ExpeditionMap from '@/features/chapters/03-expedition-map'
import Workshop from '@/features/chapters/04-workshop'
import Archive from '@/features/chapters/05-archive'
import Journal from '@/features/chapters/06-journal'

import ConnectSection from '@/components/sections/ConnectSection'

/*
  Server component. Chapters are plain document flow — the 3D camera
  rig that used to own this tree, and the `ssr: false` it forced, are
  both gone.

  Wave 2 has landed: 04 Workshop replaces MasterySection, 05 Archive
  absorbs Build + Showcase, 06 Journal replaces TravelSection. Those
  four sections are deleted rather than merely unmounted, so there is
  no second copy of the design left to drift.

  Chapters 03-06 carry their own anchor ids; only 01 and 02 need the
  wrapper, since their sections do not set one.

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
      <Workshop />
      <Archive />
      <Journal />

      {/* ── Awaiting Wave 3 ────────────────────────────────────── */}
      <ConnectSection />
    </>
  )
}
