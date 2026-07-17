# Chirag Dawra — Portfolio Website Master Plan

**Owner:** Chirag Dawra
**Purpose:** A client-facing portfolio (not a "student project" page) sent on cold outreach to convert freelance leads. It has to do three things in the first 8 seconds: prove design taste, prove technical depth, and make contacting you feel like the obvious next step.
**Status:** Planning doc — read fully before any code is written.

---

## 1. Positioning

You are not presenting yourself as "a CSE student with some projects." The site sells: **a full-stack web developer who ships production-grade, secure, well-architected software** — with IoT/embedded and content-creation as differentiators, not the headline.

Every section of the site should answer one of three client questions:
1. Can this person build what I need? → Projects, case studies, tech depth
2. Will working with them be painless? → Process section, communication style, response time
3. Is this a real business, or a hobby page? → Polish, performance, a working contact→CRM pipeline, testimonials placeholder

---

## 2. Site Architecture (Sitemap)

Single-page scroll-driven narrative for the main experience, with two deep-linkable sub-routes for case studies and the admin CMS.

```
/                          → main scrollytelling experience
  ├─ Hero                  → identity, one-line pitch, CTA
  ├─ About / Story         → who you are, your build-in-public arc
  ├─ Domain Expertise      → full-stack web + IoT/security as a Venn, not a list
  ├─ Featured Projects     → 3-4 deep case studies (Weavyn, Smart Nearby Places, etc.)
  ├─ Process               → how you work with a client (discovery → build → ship → support)
  ├─ Tech Stack            → categorized, not a badge-soup grid
  ├─ Testimonials/Proof    → placeholder structure now, real content later
  └─ Contact               → form that writes into the CRM-lite pipeline

/work/[slug]               → full case study detail page per project (deep dive, metrics, screenshots)
/admin (auth-gated)        → CMS + inquiry pipeline + analytics dashboard
```

Rationale for single-page + sub-routes: the scroll narrative is the "wow," but recruiters/clients skimming later want direct links to a specific project — hence `/work/[slug]` exists independently and is shareable.

---

## 3. Design System

### 3.1 Direction (decided based on your brief: elegant, interactive, linear scroll-driven, not heavy to load)

Continue and refine your existing indigo-navy/amber identity (already used across TheGrandWanderer and the earlier 3D portfolio plan) — but execute it as a **scroll-choreographed narrative site**, not a 3D-scene-heavy site. Full 3D scenes are the most common reason portfolio sites feel "cool but slow." Instead: 2D/typographic scroll storytelling as the backbone, with 1-2 isolated, lazy-loaded WebGL accents (hero background, cursor-reactive element) so the "wow" moment exists without weighing down every page.

### 3.2 Color Palette

| Token | Hex | Use |
|---|---|---|
| `--bg-base` | `#0B0F1A` | Primary background, near-black indigo-navy |
| `--bg-elevated` | `#111827` | Cards, panels |
| `--ink-primary` | `#F5F3EE` | Primary text (warm off-white, not pure white) |
| `--ink-muted` | `#9CA3AF` | Secondary text |
| `--accent-amber` | `#E8A945` | CTAs, highlights, hover states |
| `--accent-amber-dim` | `#B9832F` | Amber used on dark for less shout |
| `--line` | `#1F2937` | Hairlines, dividers |
| `--success` | `#34D399` | Pipeline "won" states, admin only |

Amber is used **sparingly** — one accent per viewport max. The elegance comes from restraint plus motion, not color saturation.

### 3.3 Typography

- Display: a geometric/humanist sans with real character (e.g. **Clash Display** or **General Sans**, both free, self-hostable) for headlines — large, tight tracking.
- Body: **Inter** or **Geist** for readability at small sizes.
- One serif accent (e.g. **Fraunces**) used only for pull-quotes/testimonials — a small "editorial" surprise that signals design intent.

### 3.4 Motion Principles

- **Lenis** for buttery inertial scroll (industry standard for this in 2026, 3KB, doesn't fight your DOM structure).
- **GSAP + ScrollTrigger** for the choreographed scroll narrative: pinned sections, scrub-linked reveals, staggered text, horizontal project gallery. This is what actually produces the "content comes and passes by the screen" effect you described.
- **Framer Motion** for component-level UI: hover states, page/route transitions, the contact form's state changes, admin dashboard interactions.
- Rule split (this is deliberate, not either/or): **GSAP owns the marketing/narrative scroll experience; Framer Motion owns interactive UI state.** They don't conflict — this is the standard 2026 pattern.
- Animation budget: hero entrance 600-800ms max, micro-interactions 200-400ms, nothing above 800ms. Respect `prefers-reduced-motion` everywhere — fallback to instant/CSS-only transitions.
- Every GSAP context must be scoped and reverted on unmount (`gsap.context()` / `useGSAP`) — this is the #1 cause of scroll jank in React + GSAP builds.

### 3.5 Performance Budget

- Lighthouse mobile performance ≥ 90 on `/`, ≥ 95 on `/work/[slug]`.
- Total animation JS ≤ 45KB gzipped on the homepage; inner pages use CSS transitions only where possible.
- Any WebGL/Three.js accent is a client-only, lazy-loaded island — never blocks first paint, never runs on `prefers-reduced-motion` or low-end device signals.
- Images: AVIF/WebP via `next/image`, no unoptimized hero images.

---

## 4. Tech Stack

### 4.1 Frontend
- **Next.js 15 (App Router, TypeScript)** — SSR for SEO on a site whose whole job is being found/shared, React Server Components for the content-heavy sections.
- **Tailwind CSS** — utility-first, fast to iterate, pairs cleanly with a small design token file for the palette above.
- **GSAP + ScrollTrigger**, **Lenis**, **Framer Motion** — per §3.4.
- **React Three Fiber** — isolated, for the 1-2 WebGL accents only. Not the whole site.
- **shadcn/ui** primitives for form/admin components (not the marketing pages — those are fully custom).

### 4.2 Backend (this is the "actual secure backend," not a form-to-email script)
- **Node.js + Express + TypeScript**, deployed separately from the frontend.
- **PostgreSQL** (Neon or Supabase, free tier to start) + **Prisma ORM**.
- **Auth (admin-only, single-user CMS):**
  - JWT signed **RS256**, short-lived access token (~15 min) + rotating refresh token.
  - Tokens stored in **httpOnly, Secure, SameSite=Strict cookies** — never localStorage.
  - Passwords hashed with **bcrypt**; login endpoint rate-limited and ready for optional TOTP MFA later.
- **Rate limiting:** `express-rate-limit`, Redis-backed (`rate-limit-redis` via **Upstash** free tier) so it works across instances; stricter limits on `/auth/login` and `/contact`.
- **Hardening:** `helmet` (headers), CORS locked to your frontend origin only, `zod` for all input validation (client and server), body size limits, no stack traces leaked in production error responses, `npm audit` in CI.
- **Email:** Resend (or Nodemailer + SMTP) for inquiry notifications to you, and auto-reply to the client.
- **Logging:** `pino`, structured, no sensitive data (tokens, passwords) ever logged.

### 4.3 CRM-lite (client-inquiry pipeline)
- Contact form submits to `/api/inquiries` → validated → stored in Postgres → email fired.
- Admin dashboard (`/admin`, JWT-protected) shows a Kanban-style pipeline: **New → Contacted → Qualified → Proposal Sent → Won / Lost**, drag-to-update status, notes per inquiry, timestamps.
- Basic **analytics** table: page views, project-card click-through, referrer, stored via a lightweight self-hosted event endpoint (no third-party tracker needed) — displayed as simple charts in `/admin`.

### 4.4 Deployment
- Frontend → **Vercel** (you already have this connected).
- Backend API → **Render** or **Railway** (both have workable free/low tiers for a single-service Node API).
- DB → **Neon** or **Supabase** Postgres.
- Redis → **Upstash**.
- Custom domain pointed at Vercel; API on a subdomain (`api.yourdomain.com`).

---

## 5. Content You Need to Prepare (before/while Claude Code builds UI shells)

Claude Code can scaffold everything, but it cannot invent your story. Have these ready:
- [ ] One-paragraph bio + one-line pitch (the hero needs both a short and long version)
- [ ] 3-4 projects selected for full case studies (recommend: **Weavyn**, **Smart Nearby Places Recommender**, one IoT project e.g. the ESP32 smart home system, and **TheGrandWanderer** or the system design report as a "depth" piece)
- [ ] Per project: problem, your specific contribution, stack, 2-3 real screenshots or a short screen recording, one measurable outcome if you have one
- [ ] Resume/CV as PDF for a download link
- [ ] Any real testimonials/references (even a LinkedIn recommendation screenshot counts as a placeholder-filler)
- [ ] Preferred contact routing (email you actually check, response-time promise to display, e.g. "replies within 24h")

---

## 6. MCP Servers to Connect for This Build (researched July 2026)

You already have **Figma** and **Vercel** connected in Claude.ai — both are directly useful here (Figma Dev Mode MCP reads actual design tokens if you mock up sections there first; Vercel MCP can deploy/check builds). For the Claude Code terminal session specifically, add:

| MCP Server | Why | Cost |
|---|---|---|
| **Context7** | Pulls current, version-specific docs for Next.js/GSAP/Prisma/Express at query time instead of relying on training data that goes stale fast for fast-moving frontend libs | Free |
| **Playwright MCP** | Lets Claude Code drive a real browser — navigate, screenshot, click, fill the contact form — to verify its own UI and run E2E tests autonomously. This is what makes the "test in a loop" workflow real instead of aspirational | Free, runs locally |
| **Chrome DevTools MCP** | Reads console errors, network requests, and performance traces so Claude can self-diagnose scroll jank, failed API calls, and Lighthouse regressions instead of guessing | Free |
| **GitHub MCP** | Repo ops — commits, branches, PRs — so Claude Code can work in proper feature-branch/PR cycles against your repo | Free (official) |
| **Postgres MCP** | Direct, read-focused DB queries during dev to verify schema/migrations and inspect inquiry data while debugging the CRM pipeline | Free |
| **Figma Dev Mode MCP** *(you have Figma connected already)* | If you mock the hero/case-study layout in Figma first, this reads actual design tokens/spacing instead of Claude guessing from a screenshot | Free |
| **Sentry MCP** *(optional, post-launch)* | Once deployed, lets Claude read real error/perf data to fix production issues | Free tier |

Install inside your Claude Code project (examples):
```bash
claude mcp add context7 -- npx -y @context7/mcp-server
claude mcp add playwright -- npx -y @playwright/mcp
claude mcp add github -- npx -y @github/mcp-server
claude mcp add --transport http postgres <your-connection-details>
```
Keep the active set small (4-6 max) — every server adds tool-definition tokens to context, and an overloaded tool list measurably degrades Claude's performance on the actual work.

---

## 7. Build Phases (sprints, matching your Weavyn-style sprint discipline)

- **Sprint 0 — Scaffolding:** monorepo or two-repo split (frontend/backend), CI skeleton, lint/format/type-check config, design tokens file, `.env.example`.
- **Sprint 1 — Design system + static sections:** Hero, About, Domain Expertise built with real copy/placeholder images, no animation yet. Get this pixel-right before adding motion.
- **Sprint 2 — Motion layer:** Lenis + GSAP ScrollTrigger scroll narrative wired onto the static sections; Framer Motion for nav/UI states. Test on a real low-end Android device, not just desktop.
- **Sprint 3 — Projects + case studies:** `/work/[slug]` dynamic route, case study template, project data model.
- **Sprint 4 — Backend + Auth:** Express API, Postgres/Prisma schema, JWT auth, helmet/rate-limit/CORS hardening.
- **Sprint 5 — Contact → CRM pipeline:** form, validation, email, inquiry storage, `/admin` Kanban view.
- **Sprint 6 — Analytics + polish:** event tracking table + dashboard charts, accessibility pass (WCAG AA), reduced-motion fallback, Lighthouse tuning.
- **Sprint 7 — Deploy + harden:** production deploy, custom domain, security review checklist (§4.2) re-verified against the live site, backups configured for Postgres.
- **Sprint 8 — Content fill + launch:** real copy/media in from §5, final cross-device QA, send to your first cold-outreach batch.

---

## 8. Definition of Done (per sprint, and for launch)

- Type-checks clean, lints clean, no console errors on any page.
- Lighthouse mobile ≥ 90 (marketing pages), ≥ 95 (case study pages).
- Playwright E2E passes for: nav, contact form submit → appears in admin pipeline, admin login/logout, case study deep link.
- Manual check on one real mid-tier Android device or emulated throttled CPU/network.
- No secrets in repo; `.env` gitignored; rate limits verified on `/auth/login` and `/api/inquiries`.
- Accessibility: keyboard nav works through the whole scroll narrative, focus-visible preserved, reduced-motion respected.
