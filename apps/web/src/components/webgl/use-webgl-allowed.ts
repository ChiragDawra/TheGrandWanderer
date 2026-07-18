"use client";

import { useEffect, useState } from "react";

/**
 * §3.1/§3.5 gate shared by every WebGL island: only desktop-class fine
 * pointers, never under prefers-reduced-motion or Save-Data. Static
 * markup is always the fallback.
 */
export function useWebGLAllowed(): boolean {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    if (!reduced && finePointer && !saveData) setAllowed(true);
  }, []);

  return allowed;
}
