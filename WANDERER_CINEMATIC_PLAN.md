# The Grand Wanderer — Cinematic Rebuild Plan ("The Movie")

**Status:** Awaiting Chirag's go-ahead (Gate A).
**Relation to `PORTFOLIO_MASTER_PLAN.md`:** This document **supersedes** §2 (sitemap of `/`), §3 (design system), and §3.5 (perf budget) for the public site. It **keeps intact**: §4 backend/auth/CRM (untouched), `/work/[slug]` case studies, `/admin`, analytics, and the operating loop (plan → smallest slice → real verification, small commits, sprint gates).

**Decisions locked 2026-07-17:**
- Full replacement — the movie IS the site at `/`.
- Persona is an original masked web-slinger (face never shown). No Marvel/Sony likeness.
- Zero-budget assets only: code-drawn SVG, procedural CSS/WebGL, CC0 sources. No paid generation.
- All scenes ship with full motion; triage rules in §9 govern what bends if time runs out.
- Deadline: Sunday night 2026-07-19.

---

## 1. Positioning (unchanged, restated for the new skin)

One site, two readers:
- **Technical HR / engineers** — must reach real substance fast: projects, stack, roles sought (SDE + AI engineer), contact. The reduced-motion "Graphic Novel" version (§7.4) is the guaranteed fast path — every word of content exists as real DOM text.
- **Clients** — must be stunned. The movie is the pitch: "this person can build anything."

The site never claims cinema-industry work. The craft IS the message.

## 2. Legal & IP guardrails (hard rules)

- **Never** use Spider-Man, Miles Morales, or any Spider-Verse character name, suit design, logo, still, render, or font-alike of movie logotypes. "Multiverse variant" designs are equally protected.
- **What we legally borrow is visual language** (styles aren't protectable): halftone dots, RGB-split/chromatic aberration, comic panel cuts, kinetic title slams, dusk-NYC cinematography, graffiti energy.
- The character is **The Wanderer** — original masked hero, charcoal suit + amber accents (brand colors, nothing like any spidey colorway). Webs are generic (rope/grapple lines are ancient public-domain ideas).
- Every third-party asset (textures, SFX if any) must be CC0/public-domain and logged in `apps/web/ASSETS.md` (source, license, URL). No exceptions — a reviewer who checks must find receipts.
- No "THWIP" (Marvel-associated onomatopoeia). Use neutral SFX text: *WHIP!*, *SNAP!*, *ZIP!* — or none.

## 3. Creative direction

### 3.1 The Wanderer (persona spec)
- Masked full-body figure, athletic silhouette. Charcoal `#1C2230` suit, amber `#E8A33D` piping + lens trim, large white-out angular lenses (expressive via shape, since no face).
- Built as a **layered SVG rig** authored in code: groups for head/torso/upper+forearm×2/thigh+shin×2/hands/feet, pivot origins set per joint. One source file, posed per scene.
- **5 master poses:** `perch` (rooftop crouch), `leap`, `swing` (arm up on line), `land` (three-point crouch), `wrist-check` (forearm raised toward camera).
- Motion strategy: **pose-swap with crossfade + limited limb tweens** (GSAP transforms on joint groups). No full IK — that's how this stays feasible and 60fps.

### 3.2 Palette v2 (tokens.css v2 — supersedes §3.2)
| Token | Value | Use |
|---|---|---|
| `--ink` | `#0A0E1B` | Night city base, text-on-light |
| `--dusk-indigo` | `#1D1B3A` | Sky ramp low |
| `--dusk-violet` | `#3D2462` | Sky ramp mid |
| `--dusk-magenta` | `#B03A6A` | Sky glow, RGB-split channel |
| `--accent-amber` | `#E8A33D` | Brand thread (kept from v1), suit, horizon, CTAs |
| `--holo-cyan` | `#45E6DC` | Holograms, HUD, RGB-split channel |
| `--paper` | `#E8D9B0` | Wanted posters |
| `--paper-ink` | `#2A1F14` | Poster print |

Amber survives from the v1 brand — continuity, and amber+cyan+magenta on ink is legally/visually distinct from any spidey red/blue.

### 3.3 Type system v2 (all Google Fonts, free, via next/font)
- **Anton** — trailer title slams, scene headings. Preloaded (it's the LCP element in Scene 0).
- **Bangers** — comic accents, SFX words, scene number chips. Used sparsely.
- **Rye** — wanted-poster headlines (classic western woodtype). Poster body: **Special Elite** (typewriter).
- **Inter** (already self-hosted) — all body/UI/form text. Readability is non-negotiable.
- Clash Display retires from `/` (stays wherever admin uses it). Subset latin, `display: swap`, only Anton preloaded.

### 3.4 Signature effects toolkit (cheap, 60fps-safe)
| Effect | Implementation | Cost |
|---|---|---|
| Halftone bursts | CSS repeating radial-gradient dots + mask | ~free |
| RGB split titles | 2 offset text layers (cyan/magenta) + `mix-blend-mode`, transform-only pulses | ~free |
| Letterbox bars | fixed top/bottom bars, transform in/out at scene cuts | ~free |
| Speed lines | SVG strokes, dashoffset + opacity driven by Lenis velocity | cheap |
| Slow-mo | scroll-distance dilation (more px per beat) + speed-lines fade, particle drift, subtle zoom | free |
| Comic panel wipes | `clip-path` polygon transitions between scenes | cheap |
| Film grain | tiny tiled noise PNG (self-generated), `steps()` loop, **desktop only** | cheap |
| Web lines | SVG path + DrawSVG plugin (free since GSAP 3.13) | cheap |
| Hologram | CSS gradient cone + scanlines (repeating-linear-gradient) + flicker keyframes; R3F shader upgrade is post-weekend stretch | cheap |

**Banned during scrub:** `filter`, `backdrop-filter`, `box-shadow` animation, layout-affecting properties. Transforms + opacity only — this is the anti-lag law.

---

## 4. The film — scene-by-scene storyboard

Total scroll ≈ **1,650vh** (tunable). One Lenis instance + one master GSAP ScrollTrigger sequence; each scene is a pinned full-viewport `<section>` with a scrubbed timeline. All copy below marked `[PH: …]` is a placeholder until Chirag supplies words (operating-loop rule — nothing gets fabricated).

### S0 — Title card (~150vh) `#opening`
Black screen. `CHIRAG DAWRA` slams in (Anton, SplitText char-stagger, one RGB-split pulse). Beneath: `[PH: one-line identity — SDE · AI engineer · builds cinematic web]`. Letterbox bars present. As scroll starts, type scales back and the **NYC-silhouette skyline** (4 layered SVG parallax planes, dusk gradient ramp) fades in below — camera "descends" into the city. H1 lives here (SEO + LCP is real text).
*Tech:* SplitText, layered `translateY/scale` scrub. *Fallback:* static title + skyline still.

### S1 — Rooftop (~200vh) `#about`
Dusk rooftop. **Wanderer in `perch` pose, left third**, back to camera, overlooking the city. Right two-thirds: **holographic About panel** (cyan, scanlines, slight float): `[PH: about-me paragraph]`, role chips (`SDE`, `AI Engineer`, `UI/UX-obsessed`), stack strip. Panel "boots" on enter (flicker → stable). Parallax: sky slowest, skyline mid, rooftop fast.
*Interaction:* role chips hover-glow; panel tilts ≤3° toward cursor (desktop only).

### S2 — Traversal (~500vh, the centerpiece) `#journey`
The Wanderer leaps (pose `perch→leap`) and **swings across the city as you scroll**. World container translates horizontally past 4 parallax building layers; the figure follows a MotionPath arc chain, web line DrawSVG-ing to each anchor ahead, pendulum swing timed to the arc.
**3–5 slow-mo beats** (one per building passed): scroll dilates, speed lines fade, a **comic panel card** clip-paths in with halftone burst — each card one fact: `[PH: beat 1 — e.g. years/roles]`, `[PH: beat 2 — AI work]`, `[PH: beat 3 — what I build for clients]`, `[PH: beat 4 — design philosophy]`. Sky ramps dusk → night across the journey.
**Web-grab moment** (from the original brief): mid-traversal he fires a line at a distant billboard tile, and the *camera* yanks it closer (world-container scale toward target) — the tile reads `[PH: hook line]`, then releases.
*Contingency:* beats are data-driven (array), so 5→3 is a config change, not a rebuild.

### S3 — The Wanted Board (~250vh) `#work`
Hard comic-panel wipe: night **street corner**, retro sheriff-office wall. Wanderer lands (`land` pose, dust puff) and walks off-frame; camera pushes into a corkboard of **WANTED posters = projects** (from existing `src/data/projects.ts`: weavyn, smart-nearby-places, esp32-smart-home, thegrandwanderer).
Poster anatomy: aged paper (CSS gradients), `WANTED` in Rye, project name, "mugshot" = existing **ScreenshotSlot** (designed empty frame — never fabricate captures), `REWARD:` line = stack tags (Special Elite), pin + slight random rotation.
*Interaction:* hover = poster lifts/straightens + shadow deepens; click → existing `/work/[slug]` case study (these pages survive as-is; `SiteHeader fromSubroute` already handles the return).
*A11y:* each poster is one `<a>`; full keyboard focus states styled as a flashlight ring.

### S4 — Web-shooter HUD (~200vh) `#stats`
Cut to **first-person forearm** (`wrist-check` pose art, large SVG): the web-shooter's cartridge windows are **gauges** (dataviz-skill styling): `[PH: N sites shipped]`, `[PH: N years building]`, `4 open-source/side projects`, `[PH: N clients/inquiries]`. Numbers count up on scrub; fluid levels rise in cartridges.
Honesty rule: only real numbers Chirag supplies. No invented stats — reviewers check.

### S5 — Hologram: the niches (~200vh) `#services`
A pulsing amber **button on the shooter**: `OPEN PROJECTION`. Click (or keyboard/Enter; also auto-opens at 50% scene scroll so no content is click-gated): cyan **hologram cone** projects up from the wrist, cards fan out in a shallow arc: `[PH: niches — e.g. SaaS landings · e-commerce · dashboards · AI-powered apps · portfolios]`, each with a one-liner. Flicker on open, gentle idle float.
*Tech:* CSS hologram v1; R3F shader cone is a post-weekend upgrade slot (lazy island, same gating as the constellation: coarse-pointer/reduced-motion/Save-Data).

### S6 — The Signal (contact) + credits (~150vh) `#contact`
Night rooftop, city far below. A **searchlight beam** sweeps the sky and "projects" the contact panel: full form (name/email/company/budget/message) wired to the **existing** `POST /api/inquiries` (honeypot, limiter, all Sprint-5 logic reused), plus direct email + `[PH: socials/links]`.
After submit / at page end: **credits roll** — "Written, designed & engineered by CHIRAG DAWRA · Built with Next.js, GSAP, Three.js · No Spider-Men were harmed" style crawl. Credits double as the footer/sitemap (real links).

**Persistent chrome:** minimal HUD — top-left name mark (click = scroll home), top-right scene-progress dots (S0–S6 jump nav, keyboard accessible), `SKIP INTRO ↓` visible during S0 (jumps to S3 #work — HR mercy without a separate mode).

---

## 5. Technical architecture

- **Stack unchanged:** Next.js 15 (Turbopack), GSAP + ScrollTrigger + **now-free plugins** (SplitText, DrawSVG, MotionPath), Lenis (already ticker-synced), R3F/three already installed (used only if the hologram upgrade lands). **No new deps required.**
- **Structure:** `apps/web/src/scenes/s0-title … s6-signal/` — each scene exports `<Scene>` (markup, works motionless) + `buildTimeline(ctx)` (registers into the master sequence). One `movie-choreography.tsx` replaces `scroll-choreography.tsx` patterns at `/` (same scoped-`useGSAP`, `matchMedia`-gated approach that already passed Sprint-2 verification).
- **The character** is one `wanderer.svg` React component; poses are transform states on joint groups, tweened or crossfaded. Never rasterized — crisp at any DPR, ~a few KB.
- **City art:** code-authored SVG silhouette layers (windows = pattern fills, some lit amber), gradient skies from tokens. Zero downloads.
- **Perf budget v2 (supersedes §3.5):** animation JS ≤ **80KB gz** (gsap 27 + ST 17 + MotionPath ~9 + DrawSVG ~3 + SplitText ~8 + lenis 5 ≈ 69, headroom 11); R3F/three only as a lazy island; initial route images+SVG ≤ 600KB; LCP = S0 real text; 60fps scrub on desktop, 60fps on throttled-mobile profile per operating loop (transform/opacity-only law, `will-change` only while pinned, layers ≤ 5 per scene).
- **Mobile:** same narrative, lighter staging — 2 parallax layers, shorter pins (scroll total ~60%), film grain off, poster grid 1-col. Coarse-pointer tilt/hover effects gated off.
- **SEO:** everything is semantic DOM (`<section>` + headings h1→h2), SSG, new OG poster image (self-made). The movie is decoration over a readable document — that's the whole architecture in one sentence.
- **Analytics:** existing AnalyticsTracker stays; add `scene_enter:sX` events + `data-track-slug` on posters/CTA — his own dashboard shows how deep visitors scroll into the film.

## 6. Asset pipeline (zero budget, subagent-driven)

1. **Authored in code (default):** Wanderer rig, city layers, posters, shooter, hologram, all effects. A dedicated **asset-production subagent** drafts each SVG scene composition; main session reviews against this doc before integration.
2. **CC0 only when code can't:** noise/grain tile (can self-generate), paper texture (CSS-first; CC0 fallback from Openverse/Pexels). Log every external file in `apps/web/ASSETS.md` with source + license.
3. **Nothing scraped, ever.** No movie stills, no fan art (fan art is still infringing), no "free Spider-Man PNG" sites.
4. Optional garnish, not required: royalty-free whoosh SFX behind a muted-by-default toggle. Skip unless ahead of schedule.

## 7. Non-negotiables carried over (operating loop)

1. Every slice: written micro-plan → build → **real verification** (typecheck+lint, `scripts/screenshot.mjs`, throttled-mobile trace for each scene, axe pass) before commit.
2. `[PH: …]` placeholders via the existing `<Placeholder>` component — grep `data-placeholder` stays the content ledger. No fabricated bio/stats/copy.
3. Reveals animate **opacity, not autoAlpha** (Sprint-3 lesson — visibility breaks axe heading-order).
4. **Reduced-motion = "Graphic Novel mode":** no pinning, no scrub; each scene renders as a designed still with all text visible, normal scroll. Verified the Sprint-2 way: zero hidden elements. This is also the guaranteed recruiter fast-path.
5. Keyboard: progress-dot nav, posters, hologram trigger, form — all tabbable, visible focus, no scroll-jacking traps (Lenis `anchors:true` already proven).
6. Backend/auth/§4.2 security untouched. E2E `smoke.spec.ts` updated same-sprint, not later (title renders, poster→/work/weavyn, contact submits, reduced-motion shows all content).

## 8. Build schedule (Sprint 7-Cinema)

Branch `sprint-7-cinema/act-1` off `develop`. **Pre-flight:** `sprint-6.5/3d-hero` has uncommitted WIP (constellation, webgl/, distortion-slot/) — commit or stash first; the constellation retires from `/` but the component stays (its star field can cameo in S2/S6 night skies — free craft points).

| Gate | When | Ships |
|---|---|---|
| **A** | Fri night | Plan approved → tokens v2, fonts, scene scaffold + master timeline, reduced-motion skeleton, **S0 complete** |
| **B** | Saturday | Wanderer rig + poses, **S1 rooftop**, **S2 traversal** (the centerpiece gets the most hours) |
| **C** | Sun morning | **S3 wanted board**, **S4 shooter**, **S5 hologram** |
| **D** | Sun evening | **S6 signal + credits**, HUD nav, full QA sweep (throttled mobile, axe, Lighthouse, `pnpm e2e`), triage, sprint report |

**Triage law (if behind at Sun 14:00), cut motion depth in this order — never content, never a11y:**
S5 hologram → flat panel · S4 gauges → static numbers · S2 beats 5→3 · film grain/letterbox → off.

## 9. Content Chirag must supply (the placeholder ledger)

S0 identity line · S1 about paragraph · S2 3–5 fact beats + billboard hook line · S4 real numbers (sites shipped, years, clients) · S5 niches list + one-liners · S6 socials/links · (still open from Sprint 5: auto-reply email copy). Site builds and ships with `[PH]` markers regardless — words drop in during Sprint 8 as planned.

## 10. Tooling: MCP / skills / what to attach

**Nothing to buy. One thing to fix, one optional attach:**
- **Fix (blocking my browser QA):** grant the Claude-in-Chrome extension site permission for `http://localhost:3000` (outstanding since Sprint 0; Playwright screenshots are the workaround meanwhile).
- **Optional attach: `context7` MCP** (free) — live GSAP/Three/Next docs during the build. Useful, not blocking.
- **Already sufficient:** GSAP all-plugins-free (3.13+), Google Fonts, Playwright (screenshots + e2e), Vercel MCP (Sprint 8 deploy), higgsfield unused (no subscription — plan assumes zero paid generation).
- **Skills used during build:** `dataviz` (S4 gauges), `gsd-sketch` (only if a scene needs look-variants before committing), `verify` + `code-review` before each gate commit.
- **Subagents:** asset-production subagent (SVG art per §6); optionally a second pass reviewing `ASSETS.md` licenses before Gate D.

## 11. Kickoff prompt (paste to Claude Code to start, or just say "go")

> Read `WANDERER_CINEMATIC_PLAN.md` and `PORTFOLIO_MASTER_PLAN.md` §4 (backend stays). Pre-flight: resolve uncommitted WIP on `sprint-6.5/3d-hero`, then branch `sprint-7-cinema/act-1` off `develop`. Execute Gate A exactly per plan §8: tokens v2 (§3.2), fonts (§3.3), scene scaffold with master ScrollTrigger sequence + reduced-motion Graphic Novel skeleton (§7.4), then Scene S0 to done (§4-S0), following the operating loop — micro-plan per slice, typecheck+lint+screenshot+throttled-mobile verification, small commits, placeholders for all copy (§9), effects law: transforms+opacity only (§3.4). Use an asset-production subagent for SVG art per §6. Report Gate A with built/tested/left/assumed, then stop for the Gate B go-ahead.
