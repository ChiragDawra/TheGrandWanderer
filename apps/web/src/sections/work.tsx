import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { ScreenshotSlot } from "@/components/screenshot-slot";
import { projects } from "@/data/projects";

/**
 * §3.4 horizontal project gallery. Desktop + motion: the section pins and
 * the track scrubs horizontally (scroll-choreography.tsx). Mobile and
 * reduced-motion: the same track is a native snap-scroll carousel.
 */
export function Work() {
  return (
    <section
      id="work"
      data-work
      aria-labelledby="work-heading"
      className="border-line scroll-mt-16 overflow-hidden border-t"
    >
      <div className="py-24 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto w-full max-w-6xl px-6 md:px-8">
          <p data-reveal className="text-ink-muted text-sm font-medium tracking-[0.2em] uppercase">
            03 — Selected work
          </p>
          <h2
            data-reveal
            id="work-heading"
            className="font-display text-ink mt-4 text-4xl font-semibold tracking-tight"
          >
            Case studies
          </h2>
        </div>

        <div
          data-work-viewport
          className="mt-12 overflow-x-auto pb-4 [scroll-snap-type:x_mandatory] [scrollbar-width:thin]"
        >
          <ul
            data-work-track
            className="flex w-max gap-6 pr-6 pl-6 md:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]"
          >
            {projects.map((project, i) => (
              <li
                key={project.slug}
                className="w-[85vw] max-w-105 shrink-0 snap-start lg:w-120 lg:max-w-none"
              >
                <Link
                  href={`/work/${project.slug}`}
                  data-track-slug={project.slug}
                  className="group border-line bg-elevated/40 hover:border-accent-dim block rounded-xl border p-5 transition-colors duration-300"
                >
                  <ScreenshotSlot title={project.title} note="Capture from §5" />
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-ink text-2xl font-medium tracking-tight">
                      {project.title}
                    </h3>
                    <p className="text-ink-muted shrink-0 text-xs tracking-[0.15em] uppercase">
                      {String(i + 1).padStart(2, "0")} — {project.category}
                    </p>
                  </div>
                  <p className="text-ink-muted mt-3 text-sm leading-relaxed">
                    <Placeholder>{project.tagline}</Placeholder>
                  </p>
                  <p className="text-ink group-hover:text-accent mt-4 text-sm font-medium transition-colors duration-200">
                    Read case study{" "}
                    <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
