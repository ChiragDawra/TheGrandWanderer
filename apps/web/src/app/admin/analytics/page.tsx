"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

type Summary = {
  days: number;
  totals: Partial<Record<"page_view" | "project_click", number>>;
  daily: { day: string; views: number }[];
  paths: { path: string; views: number }[];
  referrers: { referrer: string; views: number }[];
  projects: { slug: string; clicks: number }[];
};

const RANGES = [7, 30, 90] as const;
const BAR = "var(--accent-amber-dim)"; // validated vs #111827 surface (contrast ≥3:1)

/** Zero-fill the trailing N days so sparse data can't lie about spacing. */
function zeroFilledDaily(daily: Summary["daily"], days: number) {
  const byDay = new Map(daily.map((d) => [d.day.slice(0, 10), d.views]));
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(Date.now() - (days - 1 - i) * 86400000);
    const key = date.toISOString().slice(0, 10);
    return { key, label: `${date.getUTCDate()}/${date.getUTCMonth() + 1}`, views: byDay.get(key) ?? 0 };
  });
}

/** Column chart: thin marks, 4px rounded data-ends, hairline baseline. */
function DailyChart({ daily, days }: { daily: Summary["daily"]; days: number }) {
  const data = zeroFilledDaily(daily, days);
  const W = 720;
  const H = 150;
  const max = Math.max(1, ...data.map((d) => d.views));
  const gap = 2;
  const bw = Math.max(2, W / data.length - gap);
  const maxIndex = data.findIndex((d) => d.views === max);

  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full" role="img" aria-label={`Daily page views, last ${days} days`}>
      {data.map((d, i) => {
        const h = Math.round((d.views / max) * (H - 20));
        const x = i * (bw + gap);
        const y = H - h;
        const r = Math.min(4, bw / 2, h);
        return (
          <g key={d.key}>
            {d.views > 0 && (
              <path
                d={`M${x},${H} v${-(h - r)} q0,${-r} ${r},${-r} h${bw - 2 * r} q${r},0 ${r},${r} v${h - r} z`}
                fill={BAR}
              >
                <title>{`${d.key}: ${d.views} views`}</title>
              </path>
            )}
            {i === maxIndex && d.views > 0 && (
              <text x={x + bw / 2} y={y - 6} textAnchor="middle" className="fill-[var(--ink-muted)]" fontSize="11">
                {d.views}
              </text>
            )}
          </g>
        );
      })}
      <line x1="0" y1={H} x2={W} y2={H} stroke="var(--line)" strokeWidth="1" />
      <text x="0" y={H + 16} fontSize="11" className="fill-[var(--ink-muted)]">
        {data[0]?.label}
      </text>
      <text x={W} y={H + 16} textAnchor="end" fontSize="11" className="fill-[var(--ink-muted)]">
        {data[data.length - 1]?.label}
      </text>
    </svg>
  );
}

/** Horizontal magnitude rows: label · bar (rounded data-end) · value in ink. */
function BarList({ title, rows }: { title: string; rows: { label: string; value: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <section aria-label={title} className="border-line bg-elevated/30 rounded-lg border p-5">
      <h2 className="text-ink-muted mb-4 text-xs font-medium tracking-[0.15em] uppercase">{title}</h2>
      {rows.length === 0 && <p className="text-ink-muted text-sm">No events yet.</p>}
      <ul className="space-y-3">
        {rows.map((r) => (
          <li key={r.label}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-ink truncate text-sm">{r.label}</span>
              <span className="text-ink-muted text-sm tabular-nums">{r.value}</span>
            </div>
            <div
              className="mt-1.5 h-1.5 rounded-r-full"
              style={{ width: `${Math.max(2, (r.value / max) * 100)}%`, background: BAR }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function AnalyticsPage() {
  const router = useRouter();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [days, setDays] = useState<(typeof RANGES)[number]>(30);

  const load = useCallback(
    async (d: number) => {
      const res = await apiFetch(`/api/events/summary?days=${d}`);
      if (!res.ok) {
        router.replace("/admin");
        return;
      }
      setSummary((await res.json()) as Summary);
    },
    [router]
  );

  useEffect(() => {
    void load(days);
  }, [days, load]);

  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-ink text-2xl font-semibold tracking-tight">Analytics</h1>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/admin/pipeline" className="text-ink-muted hover:text-ink transition-colors duration-200">
            Pipeline
          </Link>
        </nav>
      </header>

      {/* Filter row — one row, above all charts */}
      <div role="group" aria-label="Date range" className="mb-6 flex gap-2">
        {RANGES.map((r) => (
          <button
            key={r}
            onClick={() => setDays(r)}
            aria-pressed={days === r}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors duration-200 ${
              days === r
                ? "border-accent-dim text-ink"
                : "border-line text-ink-muted hover:text-ink"
            }`}
          >
            {r}d
          </button>
        ))}
      </div>

      {summary && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="border-line bg-elevated/30 rounded-lg border p-5">
              <p className="text-ink-muted text-xs tracking-[0.15em] uppercase">Page views</p>
              <p className="font-display text-ink mt-2 text-4xl font-semibold tabular-nums">
                {summary.totals.page_view ?? 0}
              </p>
            </div>
            <div className="border-line bg-elevated/30 rounded-lg border p-5">
              <p className="text-ink-muted text-xs tracking-[0.15em] uppercase">Project clicks</p>
              <p className="font-display text-ink mt-2 text-4xl font-semibold tabular-nums">
                {summary.totals.project_click ?? 0}
              </p>
            </div>
            <div className="border-line bg-elevated/30 rounded-lg border p-5">
              <p className="text-ink-muted text-xs tracking-[0.15em] uppercase">Top referrer</p>
              <p className="text-ink mt-2 truncate text-lg">
                {summary.referrers[0]?.referrer ?? "—"}
              </p>
            </div>
          </div>

          <section aria-label="Daily page views" className="border-line bg-elevated/30 mb-6 rounded-lg border p-5">
            <h2 className="text-ink-muted mb-4 text-xs font-medium tracking-[0.15em] uppercase">
              Daily page views
            </h2>
            <DailyChart daily={summary.daily} days={summary.days} />
          </section>

          <div className="grid gap-4 lg:grid-cols-3">
            <BarList title="Top pages" rows={summary.paths.map((p) => ({ label: p.path, value: p.views }))} />
            <BarList
              title="Referrers"
              rows={summary.referrers.map((r) => ({ label: r.referrer, value: r.views }))}
            />
            <BarList
              title="Project clicks"
              rows={summary.projects.map((p) => ({ label: p.slug, value: p.clicks }))}
            />
          </div>
        </>
      )}
    </main>
  );
}
