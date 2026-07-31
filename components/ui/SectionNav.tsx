'use client'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

/*
  Mid-rebuild roster. 01-07 are the new chapters; `connect` is the last
  old section still standing in until Wave 3 replaces it with 08
  Postcard, alongside 09 Credits.
*/
const CHAPTERS = [
  { id: 'arrival',    label: 'Arrival' },
  { id: 'passport',   label: 'Passport' },
  { id: 'expedition', label: 'Map' },
  { id: 'workshop',   label: 'Workshop' },
  { id: 'archive',    label: 'Archive' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'journal',    label: 'Journal' },
  { id: 'connect',    label: 'Connect' },
]

/*
  Chapter rail.

  Three things changed when the 3D rig went away:

  1. Detection is one strategy again. The rig gave all four of its
     sections the same DOM position, so this had to special-case them
     with a proportional split of #journey. Chapters are ordinary
     document flow now, so an IntersectionObserver just works — and it
     replaces an unthrottled scroll listener.

  2. It is a real <nav> with anchor links. It was previously
     `aria-hidden` with non-interactive divs, which meant there was no
     keyboard route between chapters at all.

  3. Colours come from the brass family rather than hardcoded cream.
     The rail sits over both paper and ink chapters; cream-on-cream was
     invisible for half the page.

  Two later corrections:

  4. It has a narrow-screen form. This was `fixed right-6` at every
     width, with the labels always in the layout — on a phone that is a
     column of text down the right edge of the content. Below `md` it
     becomes a row of dots along the bottom instead, labels dropped.

  5. Chapters reserve its width. The rail is `fixed`, so it takes no
     space and will happily paint over type; only Journal ever padded
     for it. That clearance is part of the Chapter shell now, off the
     same `--s-rail` token this positions itself with.
*/
export default function SectionNav() {
  const [active, setActive] = useState(CHAPTERS[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most-visible chapter currently intersecting the band.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      // A band across the middle of the viewport: a chapter is "active"
      // once it owns the centre, not the moment it crosses the top edge.
      { rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    const els = CHAPTERS
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null)

    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="Chapters"
      className={cn(
        'fixed z-50 flex',
        // Phone: a dot row along the bottom, clear of the thumb.
        'bottom-5 left-1/2 -translate-x-1/2 flex-row items-center gap-5',
        // md+: the vertical rail, back on the trailing edge.
        'md:bottom-auto md:left-auto md:right-6 md:top-1/2',
        'md:-translate-x-0 md:-translate-y-1/2 md:flex-col md:items-end md:gap-4',
      )}
    >
      {CHAPTERS.map(({ id, label }) => {
        const isActive = active === id
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? 'true' : undefined}
            /* p-2 on phone so each dot clears the 44px touch minimum. */
            className="group flex items-center gap-2 rounded-sm p-2 -m-2 md:p-1 md:-m-1"
          >
            <span
              className={cn(
                'hidden font-mono text-label tracking-widest whitespace-nowrap text-brass-400 transition-opacity duration-200 md:inline',
                isActive
                  ? 'opacity-100'
                  : 'opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70',
              )}
            >
              {label.toUpperCase()}
            </span>
            <span
              aria-hidden
              className={cn(
                'block rounded-full transition-all duration-300',
                isActive ? 'w-2 h-2 bg-accent' : 'w-1 h-1 bg-brass-400/40',
              )}
            />
          </a>
        )
      })}
    </nav>
  )
}
