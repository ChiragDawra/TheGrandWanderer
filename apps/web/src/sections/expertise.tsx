import { Placeholder } from "@/components/placeholder";

const domains = [
  {
    label: "Full-Stack Web",
    blurb:
      "Blurb — the core offer: end-to-end web apps, from data model to deployed UI. Real scope and stack examples come from §5.",
  },
  {
    label: "IoT & Embedded",
    blurb:
      "Blurb — the differentiator: hardware-adjacent builds (ESP32, sensors, firmware-to-dashboard pipelines). Specifics from §5.",
  },
  {
    label: "Security",
    blurb:
      "Blurb — the trust signal: how security thinking (auth, hardening, threat modeling) shows up in everything you ship. Specifics from §5.",
  },
];

/* §2: "full-stack web + IoT/security as a Venn, not a list."
   Static hairline circles; the tri-intersection dot is this viewport's
   single amber accent (§3.2). */
export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="border-line scroll-mt-16 border-t">
      <div className="mx-auto max-w-6xl px-6 py-28 md:px-8">
        <p data-reveal className="text-ink-muted text-sm font-medium tracking-[0.2em] uppercase">
          02 — Domain expertise
        </p>
        <h2
          data-reveal
          id="expertise-heading"
          className="font-display text-ink mt-4 text-4xl font-semibold tracking-tight"
        >
          One person, overlapping domains
        </h2>

        {/* The Venn — decorative geometry; content is repeated accessibly below. */}
        <div data-venn aria-hidden className="relative mx-auto mt-16 aspect-[10/9] w-full max-w-lg">
          {/* Full-Stack Web — top left, label biased away from the overlap */}
          <div data-venn-circle className="border-line absolute top-0 left-0 h-[62%] w-[62%] rounded-full border">
            <span className="text-ink absolute top-[32%] left-[6%] w-[58%] text-center text-xs font-medium tracking-wide sm:text-sm">
              Full-Stack Web
            </span>
          </div>
          {/* IoT & Embedded — top right, label biased away from the overlap */}
          <div data-venn-circle className="border-line absolute top-0 right-0 h-[62%] w-[62%] rounded-full border">
            <span className="text-ink absolute top-[32%] right-[6%] w-[58%] text-center text-xs font-medium tracking-wide sm:text-sm">
              IoT &amp; Embedded
            </span>
          </div>
          {/* Security — bottom center */}
          <div data-venn-circle className="border-line absolute bottom-0 left-1/2 h-[62%] w-[62%] -translate-x-1/2 rounded-full border">
            <span className="text-ink absolute bottom-[26%] left-1/2 w-full -translate-x-1/2 text-center text-xs font-medium tracking-wide sm:text-sm">
              Security
            </span>
          </div>
          {/* Tri-intersection marker — the viewport's one amber accent */}
          <div data-venn-dot className="bg-accent absolute top-[51%] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full" />
        </div>

        <p data-reveal className="text-ink-muted mx-auto mt-10 max-w-md text-center">
          <Placeholder>
            Intersection statement — what a client gets because all three overlap in one
            person. From §5.
          </Placeholder>
        </p>

        <dl className="mt-20 grid gap-10 md:grid-cols-3">
          {domains.map((domain) => (
            <div key={domain.label} data-reveal className="border-line border-t pt-6">
              <dt className="font-display text-ink text-xl font-medium">{domain.label}</dt>
              <dd className="text-ink-muted mt-3 leading-relaxed">
                <Placeholder>{domain.blurb}</Placeholder>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
