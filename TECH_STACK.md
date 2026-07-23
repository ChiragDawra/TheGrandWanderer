# Tech Stack

## Framework
- **Next.js 14** (App Router) — `next dev` / `next build`
- **React 18**
- **TypeScript 5**

## Styling
- **Tailwind CSS 3.4** — utility classes plus a custom color palette and keyframe/animation set in `tailwind.config.ts`
- `clsx` + `tailwind-merge` — combined into a `cn()` helper (`lib/utils.ts`) for conditional class merging

## Motion & scroll
- **GSAP 3.15** + **@gsap/react** + **ScrollTrigger** — drives the 3D camera-rig timeline (the scroll-scrubbed XYZ journey)
- **Lenis** — smooth-scroll layer, synced to GSAP's ticker so `ScrollTrigger` stays in step
- **Framer Motion 12** — component-level enter/hover animations (e.g. `ConnectSection`'s reveal-on-scroll elements)

## Fonts
Loaded via `next/font/google` in `app/layout.tsx`:
- **Playfair Display** — display/serif (`--font-playfair`)
- **Space Grotesk** — sans (`--font-grotesk`)
- **Space Mono** — mono (`--font-mono`)

## Tooling
- ESLint (`eslint-config-next`)
- PostCSS
