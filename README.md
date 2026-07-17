# TheGrandWanderer — Portfolio

Client-facing portfolio website. Scroll-driven narrative frontend + secure API backend with a
CRM-lite inquiry pipeline. **`PORTFOLIO_MASTER_PLAN.md` is the source of truth** for architecture,
design system, security requirements, and the sprint plan.

## Structure

| Path       | What                                                                                  |
| ---------- | ------------------------------------------------------------------------------------- |
| `apps/web` | Next.js 15 (App Router, TypeScript, Tailwind) — marketing site + `/admin`             |
| `apps/api` | Express + TypeScript API — auth, inquiries, analytics (Postgres/Prisma from Sprint 4) |

## Commands (from repo root)

```bash
pnpm install         # install all workspaces
pnpm dev             # run web + api dev servers in parallel
pnpm build           # build all apps
pnpm lint            # lint all apps
pnpm typecheck       # type-check all apps
pnpm format:check    # prettier check
```

## Environment

Copy `apps/web/.env.example` → `apps/web/.env.local` and `apps/api/.env.example` → `apps/api/.env`.
Real `.env` files are gitignored; never commit secrets.
