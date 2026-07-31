'use client'
import { motion } from 'framer-motion'
import Chapter from '@/components/chapters/Chapter'
import Avatar from '@/components/objects/Avatar'
import Stamp from '@/components/objects/Stamp'
import WaxSeal from '@/components/objects/WaxSeal'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { paperShift, staggerParent, revealOnce } from '@/lib/motion/primitives'
import {
  PASSPORT_FIELDS,
  PASSPORT_DETAILS,
  DECLARATION,
  SIGNATURE_NOTE,
  STAMPS,
} from '@/content/chapters/passport'
import { IDENTITY } from '@/content/chapters/arrival'

/*
  ── 02 PASSPORT ────────────────────────────────────────────────
  Composition archetype: DOCUMENT PAGE.

  A portrait identity page lying on a desk — header strip, portrait
  panel, a data-field grid read in columns, a declaration set as body
  copy, and a machine-readable zone closing it out. Nothing here is a
  card or a tile; the page IS the layout, and the fields sit in it the
  way fields sit in a real document.

  Distinct from 06 Journal, the other paper chapter: this is one
  portrait page read down the vertical axis, not a sequence of spreads
  traversed horizontally.

  Motion signature: stamp impact. The page settles, then the stamps
  strike it one after another.

  Surface: ink, matching Workshop. The desk the document lies on is
  dark; the document itself is the one nested paper surface in the
  site, which is what makes it read as an object placed on top rather
  than as another panel of the page.
  ───────────────────────────────────────────────────────────────
*/

/** Machine-readable zone. Cosmetic, but derived rather than invented. */
function mrz(): [string, string] {
  const pad = (s: string, n: number) => s.toUpperCase().replace(/[^A-Z]/g, '<').padEnd(n, '<').slice(0, n)
  return [
    `P<IND${pad(IDENTITY.family, 12)}<<${pad(IDENTITY.given, 14)}`,
    `GW0001<<<4IND<<<<<<<<<<<<<<<<<<<<<<<<<<<<<0`,
  ]
}

export default function Passport() {
  const reduced = useReducedMotion()
  const [mrzTop, mrzBottom] = mrz()

  return (
    <Chapter
      id="passport"
      surface="ink"
      ariaLabel="Passport"
      className="overflow-hidden"
    >
      <header className="mx-auto mb-10 flex max-w-4xl items-center justify-between">
        <span className="font-mono text-label tracking-[0.35em] text-accent">
          02 &mdash; PASSPORT
        </span>
        <span className="font-mono text-label tracking-[0.25em] text-fg-muted/75">
          IDENTITY &middot; MISSION &middot; SIGNATURE
        </span>
      </header>

      {/*
        ── The document ────────────────────────────────────────
        The sheet settles as ONE object. An earlier pass staggered
        every field and block individually, which meant the page sat
        visibly blank for a beat and then assembled itself line by
        line — it read as loading, not as a document being set down.

        Only the stamps are staggered, below, because they genuinely
        were applied one at a time.
      */}
      <motion.article
        initial="hidden"
        whileInView="visible"
        viewport={revealOnce}
        variants={paperShift({ reduced })}
        className="relative mx-auto max-w-4xl bg-surface-paper text-text-on-paper shadow-2xl"
        /*
          The one nested surface in the site. It re-points --c-fg and
          friends for its own subtree, and CustomCursor reads the same
          attribute — which is why the cursor inverts to ink the moment
          it crosses onto the document.
        */
        data-surface="paper"
      >
        {/* Header strip */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 border-b border-edge-on-paper/50 px-6 py-4 md:px-10"
        >
          <div>
            <div className="font-display text-title font-bold leading-none">Passport</div>
            <div className="mt-1 font-mono text-label tracking-[0.3em] text-text-on-paper-muted">
              THE GRAND WANDERER
            </div>
          </div>
          <dl className="flex flex-wrap gap-x-8 gap-y-1">
            {PASSPORT_FIELDS.map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-label tracking-[0.2em] text-text-on-paper-muted/70">
                  {f.label.toUpperCase()}
                </dt>
                <dd className="font-mono text-caption text-text-on-paper">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Portrait + fields */}
        <div className="grid grid-cols-1 gap-6 px-6 py-5 md:grid-cols-[168px_1fr] md:gap-8 md:px-10 md:py-8">
          {/*
            Portrait panel. The bearer, in the well where a passport
            photo goes — the same figure that holds the right of the
            arrival plate, at the size a document requires. It was a
            letterpress `CD` monogram, which was a placeholder standing
            in for a portrait the site had no pipeline to load.
          */}
          <div className="relative h-[210px] w-full max-w-[168px] border border-edge-on-paper/60 bg-surface-paper-alt">
            <Avatar variant="compact" />
            <span className="absolute bottom-2 left-0 right-0 text-center font-mono text-label tracking-[0.25em] text-text-on-paper-muted/70">
              BEARER
            </span>
          </div>

          {/* Data fields — two columns, read like a document not a grid of cards */}
          <dl className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
            {PASSPORT_DETAILS.map((d) => (
              <div
                key={d.label}
                className="border-b border-edge-on-paper/35 pb-2"
              >
                <dt className="font-mono text-label tracking-[0.25em] text-text-on-paper-muted/70">
                  {d.label.toUpperCase()}
                </dt>
                <dd className="mt-1 font-sans text-body text-text-on-paper">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Declaration */}
        <div className="border-t border-edge-on-paper/40 px-6 py-5 md:px-10 md:py-8">
          <h2 className="font-mono text-label tracking-[0.3em] text-text-on-paper-muted/70">
            HOLDER&rsquo;S DECLARATION
          </h2>
          <p className="mt-4 max-w-2xl font-display text-lead italic leading-relaxed text-text-on-paper/85">
            {DECLARATION}
          </p>
        </div>

        {/* Signature + seal */}
        <div className="flex flex-wrap items-end justify-between gap-6 px-6 pb-5 md:px-10 md:pb-8">
          <div>
            <div
              className="font-display text-title italic leading-none text-text-on-paper"
              aria-label={`${IDENTITY.given} ${IDENTITY.family}, signature`}
            >
              {IDENTITY.given} {IDENTITY.family}
            </div>
            <div className="mt-2 h-px w-56 bg-edge-on-paper" aria-hidden />
            <div className="mt-2 font-mono text-label tracking-[0.2em] text-text-on-paper-muted/70">
              {SIGNATURE_NOTE.toUpperCase()}
            </div>
          </div>
          <WaxSeal monogram="CD" size={88} />
        </div>

        {/* Machine-readable zone */}
        <div
          className="overflow-x-auto border-t border-edge-on-paper/50 bg-surface-paper-alt/60 px-6 py-4 md:px-10"
          aria-hidden
        >
          <pre className="font-mono text-caption leading-relaxed tracking-[0.15em] text-text-on-paper-muted/75">
            {mrzTop}
            {'\n'}
            {mrzBottom}
          </pre>
        </div>

        {/*
          Stamps sit over the page edges. Absolute placement keeps them
          off the document's own flow — they were pressed onto it later.
          Hidden below md: at phone widths they would cover the fields.
        */}
        <div className="pointer-events-none absolute inset-0 hidden md:block">
          {STAMPS.map((s, i) => (
            <div
              key={s.code}
              className="pointer-events-auto absolute"
              style={{ top: `${s.top}%`, left: `${s.left}%` }}
            >
              <Stamp
                code={s.code}
                year={s.year}
                note={s.note}
                rotate={s.rotate}
                delay={0.5 + i * 0.14}
              />
            </div>
          ))}
        </div>
      </motion.article>

      {/*
        Stamps again, in flow, for narrow screens.

        This used to wrap, which stacked four stamps into two rows and
        added roughly a third of a viewport to the shortest chapter on
        the site — on the one screen where length is most expensive. It
        scrolls sideways instead now: one row, always, and the overflow
        is the affordance.
      */}
      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={revealOnce}
        variants={staggerParent({ reduced })}
        className="-mx-chapter-x mt-8 flex max-w-4xl snap-x snap-mandatory gap-8 overflow-x-auto px-chapter-x pb-2 md:hidden"
      >
        {STAMPS.map((s) => (
          <li key={s.code} className="shrink-0 snap-start">
            <Stamp code={s.code} year={s.year} note={s.note} rotate={s.rotate} />
          </li>
        ))}
      </motion.ul>
    </Chapter>
  )
}
