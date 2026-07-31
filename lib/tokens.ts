/*
  ─── Design tokens: the single source ──────────────────────────
  Bible 09-Tech-Architecture: "Design tokens live in one place."

  Two consumers read this file and nothing else:
    1. tailwind.config.ts  — build time, generates utility classes
    2. app/layout.tsx      — runtime, injects the CSS custom properties

  Because both derive from here there is no codegen step and no way
  for them to drift apart.

  Colours are stored as "R G B" channel triplets rather than hex so
  that `rgb(var(--c-brass-500) / 0.4)` works everywhere. That is what
  removes the ~75 hand-expanded rgba() literals the old code needed
  because no token carried an alpha channel.

  Palette is the bible's four families (02-Visual-Language):
  warm paper · rich ink · brass accent · deep navy support.
  `neon` is deliberately absent — the bible forbids it.
  ───────────────────────────────────────────────────────────────
*/

/** Raw ramps. Prefer the semantic aliases below in components. */
export const palette = {
  /* Warm paper — light surfaces, aged stock */
  'paper-50':  '253 249 240',
  'paper-100': '247 237 216', // was --cream
  'paper-200': '239 224 192', // was --parch
  'paper-300': '226 207 166',
  'paper-400': '201 177 131',

  /* Rich ink — type and dark surfaces */
  'ink-400': '107  91  68',
  'ink-600': ' 58  47  30',
  'ink-700': ' 36  29  18',
  'ink-800': ' 20  16   8', // was --ink
  'ink-900': ' 11   9   6', // absorbs the old ad-hoc #060504

  /* Brass — the one accent family. Stamps, seals, rules, CTAs. */
  'brass-200': '232 184 154', // was --blush
  'brass-300': '217 164  65',
  'brass-400': '196 154  28', // was --gold  · deco rules, dividers
  'brass-500': '232  97  26', // was --amber · primary accent
  'brass-700': '168  57  13', // was --rust  · pressed / deep

  /* Deep navy — supporting cool */
  'navy-400': ' 46  68 104', // absorbs the structural role of the old --sage
  'navy-500': ' 26  39  68', // was --navy
  'navy-700': ' 17  28  43',
  'navy-900': ' 12  18  32', // was --void
} as const

export type PaletteKey = keyof typeof palette

/**
 * Semantic aliases — what components should actually reference.
 * Each points at a ramp step; the generator resolves it so the
 * emitted CSS var carries a real triplet and alpha still works.
 */
export const semantic = {
  'surface-paper':     'paper-100',
  'surface-paper-alt': 'paper-200',
  'surface-ink':       'ink-800',
  'surface-ink-deep':  'ink-900',
  'surface-navy':      'navy-500',
  'surface-navy-deep': 'navy-900',

  'text-on-paper':        'ink-800',
  'text-on-paper-muted':  'ink-400',
  'text-on-ink':          'paper-100',
  'text-on-ink-muted':    'paper-400',

  'accent':      'brass-500',
  'accent-rule': 'brass-400',
  'accent-deep': 'brass-700',
  'accent-wash': 'brass-200',

  'edge-on-paper': 'paper-400',
  'edge-on-ink':   'ink-600',
} as const satisfies Record<string, PaletteKey>

export type SemanticKey = keyof typeof semantic

/*
  ── Surfaces ──────────────────────────────────────────────────
  A chapter is either paper or ink, and every colour it uses follows
  from that one fact. Before this existed, flipping a chapter meant
  rewriting `text-on-ink` → `text-on-paper` on every element in the
  file, so the two variants could — and did — drift apart.

  Now a chapter declares `data-surface` once and the five role vars
  below re-point underneath it. `text-fg` means "readable on whatever
  this chapter is", and it stays true when the chapter flips.

  Note `rule`: brass-400 carries the deco rules on ink, but on cream
  it is nearly the same value as the background. Paper gets brass-700
  instead, which is why this is a role and not a fixed alias.
*/
export const surfaces = {
  paper: {
    bg:         'surface-paper-alt',
    fg:         'text-on-paper',
    'fg-muted': 'text-on-paper-muted',
    edge:       'edge-on-paper',
    rule:       'accent-deep',
  },
  ink: {
    bg:         'surface-ink',
    fg:         'text-on-ink',
    'fg-muted': 'text-on-ink-muted',
    edge:       'edge-on-ink',
    rule:       'accent-rule',
  },
} as const satisfies Record<string, Record<string, SemanticKey>>

export type SurfaceName = keyof typeof surfaces
/** The role names themselves — `bg`, `fg`, `fg-muted`, `edge`, `rule`. */
export const surfaceRoles = Object.keys(surfaces.paper) as SurfaceRole[]
export type SurfaceRole = keyof (typeof surfaces)['paper']

/**
 * Fluid type scale. Replaces the ~40 arbitrary `text-[8px]`-style
 * values and the inline clamp() strings scattered across sections.
 */
export const typeScale = {
  label:   'clamp(0.5625rem, 0.70vw, 0.6875rem)', //  9 → 11px · mono chrome, museum labels
  caption: 'clamp(0.6875rem, 0.85vw, 0.8125rem)', // 11 → 13px
  body:    'clamp(0.875rem,  1.05vw, 1.0625rem)', // 14 → 17px
  lead:    'clamp(1.0625rem, 1.50vw, 1.375rem)',  // 17 → 22px
  title:   'clamp(1.75rem,   3.50vw, 3rem)',      // 28 → 48px
  display: 'clamp(2.5rem,    6.00vw, 6rem)',      // 40 → 96px
  hero:    'clamp(4rem,     12.00vw, 10rem)',     // 64 → 160px
} as const

/** Editorial vertical rhythm — chapter-scale spacing. */
export const space = {
  'chapter-x': 'clamp(1.5rem, 4vw, 5rem)',
  'chapter-y': 'clamp(3rem,  8vh, 7rem)',
  'stack':     'clamp(1rem,  2vh, 2rem)',
  // Clearance for the fixed chapter rail. Chapters reserve this on
  // their trailing edge so the rail never lands on top of type.
  'rail':      'clamp(2.5rem, 5vw, 4.5rem)',
} as const

/*
  ── Migration shim ───────────────────────────────────────────
  The chapter components from the old design still reference the
  original flat var names (`var(--cream)`, `var(--ink)`, …) in inline
  styles. Those components are replaced wholesale in Waves 1-3, so
  rewriting their colour references now would be work on code already
  slated for deletion.

  These aliases keep the current site rendering during the rebuild.
  Each wave deletes the entries it has made unreachable; the map is
  empty — and this block goes — once Wave 3 lands.

  Wave 2 took Build, Mastery, Showcase and Travel with it, which is
  every remaining consumer of parch, gold, navy, sage, neon, blush,
  rust and void — including the whole reason `neon` was mapped onto
  brass. The three below are all ConnectSection and SplitHeadline
  still hold, and Wave 3 retires both.
*/
export const legacyAliases = {
  cream: 'paper-100',
  amber: 'brass-500',
  ink:   'ink-800',
} as const satisfies Record<string, PaletteKey>

/* ── Generators ─────────────────────────────────────────────── */

/** Tailwind colour map: `rgb(var(--c-x) / <alpha-value>)` keeps `/opacity` syntax working. */
export function tailwindColors(): Record<string, string> {
  const out: Record<string, string> = {}
  for (const key of Object.keys(palette)) {
    out[key] = `rgb(var(--c-${key}) / <alpha-value>)`
  }
  for (const key of Object.keys(semantic)) {
    out[key] = `rgb(var(--c-${key}) / <alpha-value>)`
  }
  // Surface roles. Same shape, but what they resolve to depends on the
  // nearest [data-surface] ancestor rather than being fixed at build time.
  for (const role of surfaceRoles) {
    out[role] = `rgb(var(--c-${role}) / <alpha-value>)`
  }
  return out
}

/**
 * The CSS custom property block, injected into <head> at render time
 * by app/layout.tsx. Server-rendered, so the vars exist before first
 * paint — no flash of unstyled colour.
 */
export function tokensToCss(): string {
  const lines: string[] = []

  for (const [key, triplet] of Object.entries(palette)) {
    lines.push(`--c-${key}:${triplet.replace(/\s+/g, ' ').trim()}`)
  }
  // Semantic aliases resolve to the same triplet so alpha works on them too.
  for (const [key, ref] of Object.entries(semantic)) {
    lines.push(`--c-${key}:${palette[ref].replace(/\s+/g, ' ').trim()}`)
  }
  for (const [key, value] of Object.entries(typeScale)) {
    lines.push(`--t-${key}:${value}`)
  }
  for (const [key, value] of Object.entries(space)) {
    lines.push(`--s-${key}:${value}`)
  }
  // Migration shim — emitted as full colours, since the old inline
  // styles use them directly as `var(--cream)` rather than in rgb().
  for (const [key, ref] of Object.entries(legacyAliases)) {
    lines.push(`--${key}:rgb(${palette[ref].replace(/\s+/g, ' ').trim()})`)
  }

  /*
    Surface roles point at semantic vars rather than raw triplets, so a
    nested [data-surface] re-points them for its whole subtree — that is
    how the paper card inside the ink passport chapter inverts without
    either side knowing about the other.

    :root carries the paper set as a default so a `text-fg` used outside
    any chapter is still readable against the body background.
  */
  const block = (name: SurfaceName) =>
    Object.entries(surfaces[name])
      .map(([role, ref]) => `--c-${role}:var(--c-${ref})`)
      .join(';')

  return [
    `:root{${lines.join(';')};${block('paper')}}`,
    ...(Object.keys(surfaces) as SurfaceName[]).map(
      (name) => `[data-surface="${name}"]{${block(name)}}`,
    ),
  ].join('')
}
