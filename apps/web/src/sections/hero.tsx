import { Placeholder } from "@/components/placeholder";
import { HeroScene } from "@/components/hero-scene";

export function Hero() {
  return (
    <section data-hero aria-labelledby="hero-heading" className="relative flex min-h-svh items-center">
      {/* Static indigo glow — the only decoration; WebGL accent is a later, lazy-loaded island (§3.1). */}
      <div
        data-hero-glow
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% -12%, rgba(17, 24, 39, 0.9) 0%, rgba(30, 41, 66, 0.35) 45%, transparent 70%)",
        }}
      />
      {/* §3.1 WebGL accent — lazy island above the glow, behind the type. */}
      <HeroScene />

      <div data-hero-inner className="mx-auto w-full max-w-6xl px-6 pt-16 md:px-8">
        <p data-hero-item className="text-ink-muted text-sm font-medium tracking-[0.2em] uppercase">
          Full-stack web developer
        </p>

        <h1
          data-hero-item
          id="hero-heading"
          className="font-display text-ink mt-6 max-w-4xl text-[clamp(2.5rem,7.5vw,5.5rem)] leading-[1.02] font-semibold tracking-tight text-balance"
        >
          <Placeholder>One-line pitch that sells outcomes, not tools.</Placeholder>
        </h1>

        <p data-hero-item className="text-ink-muted mt-8 max-w-xl text-lg leading-relaxed">
          <Placeholder>
            Short supporting line — who you help, what you ship, and why it&apos;s painless to
            work with you. Comes from §5.
          </Placeholder>
        </p>

        <div data-hero-item className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="#contact"
            className="bg-accent hover:bg-accent-dim rounded-full px-7 py-3 text-sm font-semibold text-[#0B0F1A] transition-colors duration-200"
          >
            Start a project
          </a>
          <a
            href="#about"
            className="text-ink-muted hover:text-ink text-sm transition-colors duration-200"
          >
            More about me ↓
          </a>
        </div>
      </div>

      <p
        data-hero-hint
        aria-hidden
        className="text-ink-muted absolute bottom-8 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] uppercase"
      >
        Scroll
      </p>
    </section>
  );
}
