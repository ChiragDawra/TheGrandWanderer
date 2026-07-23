# The Grand Wanderer — Overview

A personal portfolio site for Chirag Dawra, framed as a first-person journey through five chapters: **Intro → Build → Mastery → Showcase → Wanderer → Connect**.

## The 3D journey

On capable devices, the first four chapters (Intro, Build, Mastery, Showcase) aren't separate scrollable pages — they're flat planes positioned in 3D Z-space inside a single "world rig." As the user scrolls, GSAP drives the rig through a camera flythrough with three named transitions:

- **DIVE** (Intro → Build) — pitch forward, like cresting a hill
- **BANK** (Build → Mastery) — a horizon roll, like a plane banking
- **PLUNGE** (Mastery → Showcase) — steep nose-down with a genuine drop, then a catch

An atmosphere layer (receding border frames + floating star-points) adds depth as the camera moves through it. Scroll is smoothed with Lenis.

**Wanderer** and **Connect** deliberately sit outside the 3D rig as normal top-level sections — Wanderer runs its own pinned, horizontal-drag scroll interaction that isn't compatible with the rig's transformed/fixed positioning.

## Fallback experience

Users with `prefers-reduced-motion: reduce` or a coarse pointer (touch/mobile) get a flat, vertically-stacked version of the same five sections — no scroll-jacking, no 3D transforms — resolved synchronously on mount so there's no flash of the wrong layout.

## Sections

| Section | Role |
|---|---|
| Intro | Opening / who-I-am |
| Build | What I build |
| Mastery | Skills / depth |
| Showcase | Project highlights |
| Wanderer (Travel) | Pinned horizontal-drag interaction |
| Connect | Contact — email, socials, availability |

## Supporting UI

A fixed side nav (`SectionNav`) tracks scroll position and highlights the active chapter — using proportional-split detection while in 3D mode, and direct landmark offsets in the fallback stack. Also included: a custom cursor, a scroll progress bar, magnetic buttons, scramble-text, and split-headline reveal components.
