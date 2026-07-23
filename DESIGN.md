# Design Language

The visual direction leans into **vintage travel-poster / art-deco**, framing the portfolio itself as a journey — down to the chapter names (Intro, Build, Mastery, Showcase, **Wanderer**, Connect) and the numbered section labels (`01`–`05`).

## Palette

Defined once as both CSS custom properties (`app/globals.css`) and Tailwind theme colors (`tailwind.config.ts`), so the same tokens work in inline styles and utility classes:

| Token | Hex | Feel |
|---|---|---|
| `cream` | `#F7EDD8` | primary light background |
| `parch` | `#EFE0C0` | secondary paper tone |
| `amber` | `#E8611A` | primary accent — CTAs, glows, active states |
| `gold` | `#C49A1C` | secondary accent — dividers, deco lines |
| `navy` | `#1A2744` | cool contrast |
| `ink` | `#141008` | primary dark background |
| `sage` | `#5C7A6A` | muted green accent |
| `neon` | `#F5E642` | high-contrast highlight text |
| `blush` | `#E8B89A` | warm tint |
| `rust` | `#A8390D` | deep accent |
| `void` | `#0C1220` | darkest background |

Warm ink/amber/gold dominates the dark sections; cream/parch carries the lighter ones.

## Texture & atmosphere

- A subtle animated **film-grain overlay** sits over the whole page (`body::before`, SVG turbulence filter), disabled under `prefers-reduced-motion`.
- The 3D journey's `AtmosphereLayer` scatters receding border frames and small "star-point" dots through Z-space — a night-sky/travel-poster depth cue that thins out automatically on lower-power devices.
- Utility classes like `.glass-warm` (frosted amber-tinted glass), `.deco-line` (gold gradient rule), `.neon-text`, and `.amber-glow` give recurring accent treatments used across sections.

## Typography

- **Playfair Display** for display/headline moments — the serif carries the "vintage poster" register.
- **Space Grotesk** for body copy — a clean geometric sans for readability.
- **Space Mono** for labels, tags, and UI chrome (section numbers, nav labels, scramble text) — the monospace signals "system/interface" against the display serif's "editorial" tone.

## Interaction feel

- Custom cursor replaces the native one everywhere (`* { cursor: none !important; }`).
- A fixed side nav with small glowing dots tracks scroll position, brightening the active chapter's label.
- Scroll-driven camera motion (dive, bank, plunge) stands in for page transitions — motion is treated as narrative pacing, not decoration, and is fully disabled for reduced-motion/touch users in favor of a flat, calm equivalent.
