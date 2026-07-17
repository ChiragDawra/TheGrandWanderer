import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScreenshotSlot } from "@/components/screenshot-slot";
import { Placeholder } from "@/components/placeholder";
import { getAdjacentProject, getProject, projects } from "@/data/projects";

/* §3.5: case-study pages are CSS-only — no GSAP/Lenis imports here. */

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} — Chirag Dawra`,
    description: `[PLACEHOLDER] ${project.tagline}`,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { next } = getAdjacentProject(slug);

  return (
    <>
      <SiteHeader fromSubroute />
      <main id="content" className="mx-auto max-w-4xl px-6 pt-32 pb-24 md:px-8">
        <Link
          href="/#work"
          className="text-ink-muted hover:text-ink text-sm transition-colors duration-200"
        >
          ← All work
        </Link>

        {/* Case-study hero */}
        <header className="mt-10">
          <p className="text-ink-muted text-sm font-medium tracking-[0.2em] uppercase">
            {project.category} — {project.year}
          </p>
          <h1 className="font-display text-ink mt-4 text-5xl font-semibold tracking-tight text-balance md:text-6xl">
            {project.title}
          </h1>
          <p className="text-ink-muted mt-6 max-w-2xl text-xl leading-relaxed">
            <Placeholder>{project.tagline}</Placeholder>
          </p>
        </header>

        <dl className="border-line mt-12 grid grid-cols-2 gap-6 border-y py-6 md:grid-cols-3">
          <div>
            <dt className="text-ink-muted text-xs tracking-[0.15em] uppercase">Role</dt>
            <dd className="text-ink mt-2 text-sm">
              <Placeholder>{project.role}</Placeholder>
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted text-xs tracking-[0.15em] uppercase">Stack</dt>
            <dd className="text-ink mt-2 text-sm">
              <Placeholder>{project.stack.join(", ")}</Placeholder>
            </dd>
          </div>
          <div>
            <dt className="text-ink-muted text-xs tracking-[0.15em] uppercase">Year</dt>
            <dd className="text-ink mt-2 text-sm">
              <Placeholder>{project.year}</Placeholder>
            </dd>
          </div>
        </dl>

        <ScreenshotSlot title={project.title} className="mt-12" />

        <section aria-labelledby="problem-heading" className="mt-16">
          <h2
            id="problem-heading"
            className="font-display text-ink text-2xl font-semibold tracking-tight"
          >
            The problem
          </h2>
          <p className="text-ink-muted mt-4 text-lg leading-relaxed">
            <Placeholder>{project.problem}</Placeholder>
          </p>
        </section>

        <section aria-labelledby="contribution-heading" className="mt-14">
          <h2
            id="contribution-heading"
            className="font-display text-ink text-2xl font-semibold tracking-tight"
          >
            What I did
          </h2>
          <ul className="mt-4 space-y-4">
            {project.contribution.map((item, i) => (
              <li key={i} className="text-ink-muted flex gap-4 text-lg leading-relaxed">
                <span aria-hidden className="text-accent-dim font-display text-sm leading-7">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Placeholder>{item}</Placeholder>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="outcome-heading" className="mt-14">
          <h2
            id="outcome-heading"
            className="font-display text-ink text-2xl font-semibold tracking-tight"
          >
            Outcome
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.outcomes.map((o, i) => (
              <div key={i} className="border-line bg-elevated rounded-lg border p-6">
                <p className="font-display text-ink text-4xl font-semibold">
                  <Placeholder>{o.metric}</Placeholder>
                </p>
                <p className="text-ink-muted mt-2 text-sm">
                  <Placeholder>{o.label}</Placeholder>
                </p>
              </div>
            ))}
          </div>
        </section>

        <ScreenshotSlot
          title={project.title}
          note="Second capture or short screen recording — §5"
          className="mt-16"
        />

        {/* Next project */}
        <nav aria-label="Next project" className="border-line mt-20 border-t pt-8">
          <p className="text-ink-muted text-xs tracking-[0.15em] uppercase">Next case study</p>
          <Link
            href={`/work/${next.slug}`}
            className="font-display text-ink hover:text-accent mt-3 inline-block text-3xl font-semibold tracking-tight transition-colors duration-200"
          >
            {next.title} →
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
