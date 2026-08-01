# The Grand Wanderer

Chirag Dawra's portfolio, written as a travel journal. The page is one
continuous scroll through numbered chapters, each with its own object
vocabulary — a passport, an expedition map, a workshop bench, an archive
drawer — rather than a repeated card grid.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## The chapters

Composed in order in `app/page.tsx`; each lives in `features/chapters/`
and its copy lives in `content/chapters/`.

| # | Chapter | Directory |
|---|---|---|
| 01 | Arrival | `features/chapters/01-arrival` |
| 02 | Passport | `features/chapters/02-passport` |
| 03 | Expedition Map | `features/chapters/03-expedition-map` |
| 04 | Workshop | `features/chapters/04-workshop` |
| 05 | Archive | `features/chapters/05-archive` |
| 06 | Hackathons | `features/chapters/06-hackathons` |
| 07 | Journal | `features/chapters/07-journal` |
| — | Connect | `components/sections/ConnectSection.tsx` |

Chapters alternate cream and ink backgrounds down the page. That
alternation is load-bearing: inserting or reordering a chapter means
checking the surfaces on either side still alternate.

## Layout

```
app/                 route shell, globals.css, fonts
features/chapters/   one directory per chapter
features/scroll/     Lenis smooth-scroll provider
components/objects/  the physical props (passport, compass, wave, …)
components/ui/       shared primitives (cursor, nav, buttons, text effects)
content/chapters/    chapter copy and data, separate from the markup
lib/motion/          motion tokens and primitives
hooks/               viewport, pointer and scroll-progress hooks
```

## Stack

Next.js 14 (App Router) · React 18 · TypeScript 5 · Tailwind CSS 3.4 ·
GSAP + ScrollTrigger · Lenis · Framer Motion · Spline.

Chapters are server components in plain document flow. The global 3D
camera rig that earlier versions used was removed; motion is now local to
the chapter that needs it, and every effect has a reduced-motion path.

## Design authority

`The-Grand-Wanderer-Design-Bible/` is the source of truth for visual
language, layout, motion and component rules — start at `00-Authority.md`.
Where this README and the Design Bible disagree, the Bible wins.
