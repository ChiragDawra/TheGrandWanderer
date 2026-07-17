import { Placeholder } from "@/components/placeholder";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-line scroll-mt-16 border-t">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-28 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8">
        <div data-reveal className="md:sticky md:top-28 md:self-start">
          <p className="text-ink-muted text-sm font-medium tracking-[0.2em] uppercase">
            01 — About
          </p>
          <h2
            id="about-heading"
            className="font-display text-ink mt-4 text-4xl font-semibold tracking-tight"
          >
            The story
          </h2>
        </div>

        <div className="text-ink-muted space-y-6 text-lg leading-relaxed">
          <p data-reveal>
            <Placeholder>
              Bio paragraph one — who you are and what you build. Long-form version of the §5
              bio goes here; roughly this length, two to three sentences that open with the
              strongest fact.
            </Placeholder>
          </p>
          <p data-reveal>
            <Placeholder>
              Bio paragraph two — the build-in-public arc: what you have shipped, learned, and
              documented along the way, and what that means for a client&apos;s project.
            </Placeholder>
          </p>

          {/* §3.3 — the single serif accent, reserved for pull-quotes. */}
          <blockquote data-reveal className="border-accent-dim my-12 border-l-2 pl-6 md:pl-8">
            <p className="font-serif-accent text-ink text-2xl leading-snug italic md:text-3xl">
              <Placeholder>
                One sentence in your own voice that earns the serif — the line clients should
                remember you by.
              </Placeholder>
            </p>
          </blockquote>

          <p data-reveal>
            <Placeholder>
              Bio paragraph three — how you work: communication style, response time, and what
              makes the process painless. Ends with a bridge toward the expertise section.
            </Placeholder>
          </p>
        </div>
      </div>
    </section>
  );
}
