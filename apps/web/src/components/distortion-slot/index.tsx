"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { useWebGLAllowed } from "@/components/webgl/use-webgl-allowed";

const DistortionScene = dynamic(() => import("./scene"), { ssr: false });

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Screenshot slot with WebGL hover distortion (homepage work gallery only —
 * case-study pages stay CSS-only per §3.5). Paints the same panel visual
 * as ScreenshotSlot into a shader texture; the static markup is the
 * fallback for phones, reduced-motion, Save-Data, and WebGL failure.
 * Real §5 screenshots will replace the painted monogram texture.
 */
export function DistortionSlot({ title, note }: { title: string; note: string }) {
  const allowed = useWebGLAllowed();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [cardEl, setCardEl] = useState<Element | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!allowed || !wrapRef.current) return;
    const el = wrapRef.current;
    setCardEl(el.closest("[data-track-slug]") ?? el);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "250px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [allowed]);

  const showScene = allowed && inView && cardEl && wrapRef.current;

  return (
    <div
      ref={wrapRef}
      role="img"
      aria-label={`${title} — screenshot placeholder`}
      className="border-line bg-elevated relative aspect-[16/10] overflow-hidden rounded-lg border"
    >
      {showScene ? (
        <SceneBoundary>
          <div aria-hidden className="absolute inset-0">
            <DistortionScene title={title} cardEl={cardEl} wrapEl={wrapRef.current!} />
          </div>
        </SceneBoundary>
      ) : (
        <>
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 90% 70% at 50% 0%, rgba(31, 41, 55, 0.55) 0%, transparent 65%)",
            }}
          />
          <span
            aria-hidden
            className="font-display text-ink-muted/40 absolute inset-0 flex items-center justify-center text-6xl font-semibold"
          >
            {title.charAt(0)}
          </span>
        </>
      )}
      <span className="text-ink-muted absolute bottom-3 left-1/2 w-max max-w-[90%] -translate-x-1/2 text-xs tracking-wide">
        [{note}]
      </span>
    </div>
  );
}
