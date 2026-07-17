"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

const Constellation = dynamic(() => import("./constellation"), { ssr: false });

/** WebGL is an enhancement — any failure renders nothing, never an error. */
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
 * §3.1/§3.5 gate for the hero WebGL island:
 * - never on prefers-reduced-motion, coarse pointers (phones), or Save-Data
 * - loads on idle AFTER first paint (never blocks LCP)
 * - render loop pauses while the hero is off-screen
 * The static glow div behind this remains the universal fallback.
 */
export function HeroScene() {
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    if (reduced || !finePointer || saveData) return;

    const load = () => setReady(true);
    if ("requestIdleCallback" in window) {
      requestIdleCallback(load, { timeout: 2500 });
    } else {
      setTimeout(load, 400);
    }
  }, []);

  useEffect(() => {
    if (!ready || !ref.current) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true));
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ready]);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 -z-10">
      {ready && (
        <SceneBoundary>
          <Constellation active={visible} />
        </SceneBoundary>
      )}
    </div>
  );
}
