"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { API_BASE } from "@/lib/api";

function send(body: Record<string, string | undefined>) {
  fetch(`${API_BASE}/api/events`, {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => {
    /* analytics must never surface errors to visitors */
  });
}

/**
 * §4.3 self-hosted tracker: page views on route change + delegated clicks on
 * [data-track-slug] project cards. Respects Do Not Track; never tracks /admin;
 * stores no cookies or identifiers.
 */
export function AnalyticsTracker() {
  const pathname = usePathname();
  const firstLoad = useRef(true);

  useEffect(() => {
    if (navigator.doNotTrack === "1") return;
    if (pathname.startsWith("/admin")) return;
    send({
      type: "page_view",
      path: pathname,
      referrer: firstLoad.current ? document.referrer || undefined : undefined,
    });
    firstLoad.current = false;
  }, [pathname]);

  useEffect(() => {
    if (navigator.doNotTrack === "1") return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const el = target?.closest?.("[data-track-slug]");
      const slug = el?.getAttribute("data-track-slug");
      if (slug) send({ type: "project_click", path: window.location.pathname, slug });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
