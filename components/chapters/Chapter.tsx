import type { ReactNode, RefObject } from 'react'
import type { SurfaceName } from '@/lib/tokens'
import { cn } from '@/lib/utils'

/*
  ── Chapter shell ──────────────────────────────────────────────
  Every chapter was hand-rolling the same <section>: the surface
  colour, the chapter padding, an aria-label and a `data-cursor`
  attribute. Six copies of one decision, and they had already drifted
  — ConnectSection reached for raw `px-8 md:px-14` and a legacy var
  while the rest used the spacing tokens.

  Three things live here now:

  1. `data-surface`. It sets the background and re-points --c-fg and
     friends for the subtree (see lib/tokens.ts), so a chapter flips
     between cream and ink by changing one prop rather than every
     colour class in the file. CustomCursor reads the same attribute
     to decide its own colour, which is why `data-cursor` is gone.

  2. The rail gutter. SectionNav is `fixed` with no layout presence,
     so chapters have to reserve its width themselves or it paints on
     top of their type. Only Journal ever remembered to. Reserving it
     here means it cannot be forgotten again.

  3. The scroll driver. Pinned chapters need a taller outer element to
     scrub against, and the anchor id has to sit on that outer element
     or the rail's IntersectionObserver measures the sticky viewport
     pane instead of the scene.
*/

export interface ChapterScene {
  ref: RefObject<HTMLDivElement>
  /** Height of the scroll driver, e.g. `260vh`. `auto` unpins. */
  height: string
  /** False collapses the scene to ordinary flow (narrow / reduced). */
  pinned: boolean
}

interface ChapterProps {
  id: string
  surface: SurfaceName
  children: ReactNode
  /** Extra classes for the <section>. */
  className?: string
  ariaLabel?: string
  scene?: ChapterScene
}

export default function Chapter({
  id,
  surface,
  children,
  className,
  ariaLabel,
  scene,
}: ChapterProps) {
  const section = (
    <section
      /* Unpinned chapters own the anchor; pinned ones hand it to the driver. */
      id={scene ? undefined : id}
      data-surface={surface}
      aria-label={ariaLabel}
      className={cn(
        'relative w-full bg-bg text-fg',
        'px-chapter-x py-chapter-y',
        /*
          Rail clearance, on whichever edge the rail is currently on:
          a dot row along the bottom below `md`, the vertical rail on
          the right above it. Reserving the right gutter on a phone
          would just narrow the measure for a rail that isn't there.
        */
        'pb-[calc(var(--s-chapter-y)+var(--s-rail))]',
        'md:pb-chapter-y md:pr-[max(var(--s-chapter-x),var(--s-rail))]',
        scene?.pinned && 'sticky top-0 h-screen overflow-hidden',
        className,
      )}
    >
      {children}
    </section>
  )

  if (!scene) return section

  return (
    <div
      id={id}
      ref={scene.ref}
      className="relative"
      style={{ height: scene.pinned ? scene.height : 'auto' }}
    >
      {section}
    </div>
  )
}
