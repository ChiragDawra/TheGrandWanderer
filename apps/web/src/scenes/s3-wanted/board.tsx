"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Placeholder } from "@/components/placeholder";
import { ScreenshotSlot } from "@/components/screenshot-slot";
import { projects, type Project } from "@/data/projects";

/* Deterministic poster tilts — "slight random rotation" (§4-S3) without
   hydration-unsafe randomness. */
const TILTS = [-2.4, 1.8, -1.2, 2.6];

/**
 * The corkboard of WANTED posters (§4-S3) + the game-style case-file preview.
 * Progressive enhancement: every poster is a REAL link to /work/[slug] — no
 * JS (or a modifier-click, or reduced JS) navigates straight there. With JS,
 * a plain click intercepts into a "CASE FILE" dossier dialog: mugshot,
 * tagline, reward stack, and the OPEN FULL CASE FILE action that performs the
 * original navigation. Escape/backdrop/close all dismiss; focus is moved in
 * on open and restored on close. All copy is data/placeholder-driven — the
 * game chrome (labels, stamps) asserts no facts (§7.2 honesty rule).
 */
export function WantedBoard() {
  const [active, setActive] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const fileRef = useRef<HTMLDivElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  /* Escape closes; Tab cycles inside the dialog (light trap). */
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "Tab" && fileRef.current) {
        const focusables = fileRef.current.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])"
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    /* The film must not scrub away underneath an open case file. */
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    fileRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [active, close]);

  return (
    <div data-s3-board className="s3-corkboard mt-10 rounded-xl p-5 md:p-8">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((project, i) => (
          <li key={project.slug} data-s3-poster-slot>
            <Link
              href={`/work/${project.slug}`}
              data-track-slug={project.slug}
              data-s3-poster
              className="s3-poster group relative block p-4 pt-6 text-center"
              style={{ "--tilt": `${TILTS[i % TILTS.length]}deg` } as React.CSSProperties}
              onClick={(e) => {
                /* Modifier clicks keep native behavior (new tab etc.). */
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                triggerRef.current = e.currentTarget;
                setActive(project);
              }}
            >
              <span aria-hidden className="s3-pin" />
              <span
                aria-hidden
                className="font-poster text-paper-ink block text-3xl tracking-[0.12em]"
              >
                WANTED
              </span>
              <ScreenshotSlot
                title={project.title}
                note="Capture from §5"
                className="s3-mugshot mt-3"
              />
              <h3 className="font-poster text-paper-ink mt-3 text-xl leading-tight">
                {project.title}
              </h3>
              <p className="font-typewriter text-paper-ink/80 mt-1 text-[0.7rem] tracking-wide uppercase">
                {project.category} · {project.year}
              </p>
              <p className="font-typewriter text-paper-ink mt-3 border-t border-dashed border-[color-mix(in_srgb,var(--paper-ink)_40%,transparent)] pt-2 text-xs leading-relaxed">
                REWARD: <Placeholder>{project.stack.join(" · ")}</Placeholder>
              </p>
            </Link>
          </li>
        ))}
      </ul>

      {active &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
            <div aria-hidden className="s3-file-backdrop absolute inset-0" onClick={close} />
            <div
              ref={fileRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="s3-file-title"
              className="s3-file relative w-[min(640px,94vw)] max-h-[92svh] overflow-y-auto p-6 md:p-8"
            >
              <p className="font-typewriter text-ink-muted text-xs tracking-[0.18em] uppercase">
                Case file №{String(projects.indexOf(active) + 1).padStart(2, "0")} · status:{" "}
                <span className="text-accent">at large</span>
              </p>
              <h3 id="s3-file-title" className="font-poster text-ink mt-2 text-3xl md:text-4xl">
                {active.title}
              </h3>
              <p className="font-typewriter text-ink-muted mt-1 text-xs tracking-wide uppercase">
                {active.category} · {active.year}
              </p>
              <span aria-hidden className="s3-stamp font-poster">
                Apprehend on sight
              </span>
              <ScreenshotSlot title={active.title} note="Capture from §5" className="mt-5" />
              <p className="text-ink-muted mt-5 leading-relaxed">
                <Placeholder>{active.tagline}</Placeholder>
              </p>
              <p className="font-typewriter text-ink mt-4 text-sm leading-relaxed">
                REWARD: <Placeholder>{active.stack.join(" · ")}</Placeholder>
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={`/work/${active.slug}`}
                  data-track-slug={active.slug}
                  className="s3-file-cta font-typewriter text-sm tracking-wide uppercase"
                >
                  ► Open full case file
                </Link>
                <button
                  type="button"
                  onClick={close}
                  className="s3-file-cta s3-file-cta--ghost font-typewriter text-sm tracking-wide uppercase"
                >
                  ✕ Close <span aria-hidden>[esc]</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
