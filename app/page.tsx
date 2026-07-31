import SectionNav from '@/components/ui/SectionNav'

import Arrival from '@/features/chapters/01-arrival'
import Passport from '@/features/chapters/02-passport'
import ExpeditionMap from '@/features/chapters/03-expedition-map'
import Workshop from '@/features/chapters/04-workshop'
import Archive from '@/features/chapters/05-archive'
import Hackathons from '@/features/chapters/06-hackathons'
import Journal from '@/features/chapters/07-journal'

import ConnectSection from '@/components/sections/ConnectSection'

/*
  Server component. Chapters are plain document flow — the 3D camera
  rig that used to own this tree, and the `ssr: false` it forced, are
  both gone.

  Wave 2 has landed: 04 Workshop replaces MasterySection, 05 Archive
  absorbs Build + Showcase, 06 Journal replaces TravelSection. Those
  four sections are deleted rather than merely unmounted, so there is
  no second copy of the design left to drift.

  Every chapter now carries its own anchor id, via the shared Chapter
  shell — 01 and 02 used to need a wrapper div here because their
  sections did not set one.

  Chapters alternate cream and ink down the page. That rhythm is the
  composition, so inserting or reordering a chapter means checking the
  surfaces either side of it still alternate.

    Wave 3 → ConnectSection becomes 08 Postcard, 09 Credits
*/
export default function Home() {
  return (
    <>
      <SectionNav />

      <Arrival />
      <Passport />
      <ExpeditionMap />
      <Workshop />
      <Archive />
      <Hackathons />
      <Journal />

      {/* ── Awaiting Wave 3 ────────────────────────────────────── */}
      <ConnectSection />
    </>
  )
}
