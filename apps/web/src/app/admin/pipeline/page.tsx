"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

type Note = { id: string; body: string; createdAt: string };
type Status = "NEW" | "CONTACTED" | "QUALIFIED" | "PROPOSAL_SENT" | "WON" | "LOST";
type Inquiry = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  budget: string | null;
  message: string;
  status: Status;
  referrer: string | null;
  createdAt: string;
  notes: Note[];
};

const COLUMNS: { key: Status; label: string }[] = [
  { key: "NEW", label: "New" },
  { key: "CONTACTED", label: "Contacted" },
  { key: "QUALIFIED", label: "Qualified" },
  { key: "PROPOSAL_SENT", label: "Proposal sent" },
  { key: "WON", label: "Won" },
  { key: "LOST", label: "Lost" },
];

function timeAgo(iso: string): string {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${mins}m ago`;
  if (mins < 60 * 24) return `${Math.round(mins / 60)}h ago`;
  return `${Math.round(mins / 1440)}d ago`;
}

export default function PipelinePage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [banner, setBanner] = useState("");
  const [noteDraft, setNoteDraft] = useState("");
  const drawerRef = useRef<HTMLElement | null>(null);

  // Move focus into the drawer when it opens (WCAG focus management).
  useEffect(() => {
    if (selected) drawerRef.current?.focus();
  }, [selected]);

  const load = useCallback(async () => {
    const res = await apiFetch("/api/inquiries");
    if (!res.ok) {
      router.replace("/admin");
      return;
    }
    const body = (await res.json()) as { inquiries: Inquiry[] };
    setInquiries(body.inquiries);
  }, [router]);

  // Dialog a11y: Escape closes the notes drawer.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  useEffect(() => {
    apiFetch("/auth/me").then(async (res) => {
      if (!res.ok) {
        router.replace("/admin");
        return;
      }
      const body = (await res.json()) as { email: string };
      setEmail(body.email);
      void load();
    });
  }, [router, load]);

  async function moveTo(id: string, status: Status) {
    const prev = inquiries;
    setInquiries((list) => list.map((q) => (q.id === id ? { ...q, status } : q)));
    setBanner("");
    const res = await apiFetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      setInquiries(prev);
      setBanner("Could not update status — try again.");
    }
  }

  async function addNote() {
    if (!selected || !noteDraft.trim()) return;
    const res = await apiFetch(`/api/inquiries/${selected.id}/notes`, {
      method: "POST",
      body: JSON.stringify({ body: noteDraft.trim() }),
    });
    if (res.ok) {
      const { note } = (await res.json()) as { note: Note };
      setNoteDraft("");
      setInquiries((list) =>
        list.map((q) => (q.id === selected.id ? { ...q, notes: [...q.notes, note] } : q))
      );
      setSelected((s) => (s ? { ...s, notes: [...s.notes, note] } : s));
    } else {
      setBanner("Could not add note — try again.");
    }
  }

  async function logout() {
    await apiFetch("/auth/logout", { method: "POST" });
    router.replace("/admin");
  }

  return (
    <main className="px-6 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-ink text-2xl font-semibold tracking-tight">
            Inquiry pipeline
          </h1>
          <p className="text-ink-muted mt-1 text-sm">{email}</p>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="/admin/analytics"
            className="text-ink-muted hover:text-ink text-sm transition-colors duration-200"
          >
            Analytics
          </a>
          <button
            onClick={logout}
            className="border-line text-ink hover:border-accent hover:text-accent rounded-full border px-4 py-1.5 text-sm transition-colors duration-200"
          >
            Sign out
          </button>
        </div>
      </header>

      <p
        aria-live="polite"
        className={`mb-4 text-sm text-red-400 transition-opacity duration-300 ${banner ? "opacity-100" : "opacity-0"}`}
      >
        {banner}
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {COLUMNS.map((col) => {
          const cards = inquiries.filter((q) => q.status === col.key);
          return (
            <section
              key={col.key}
              aria-label={col.label}
              data-column={col.key}
              className="border-line bg-elevated/30 min-h-40 rounded-lg border p-3"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const id = e.dataTransfer.getData("text/plain");
                if (id) void moveTo(id, col.key);
              }}
            >
              <h2 className="mb-3 flex items-center gap-2 text-xs font-medium tracking-[0.15em] uppercase">
                <span
                  className={`inline-block h-2 w-2 rounded-full ${col.key === "WON" ? "bg-success" : col.key === "LOST" ? "bg-line" : "bg-accent-dim"}`}
                />
                <span className="text-ink-muted">{col.label}</span>
                <span className="text-ink-muted/60 ml-auto">{cards.length}</span>
              </h2>
              <ul className="space-y-2">
                {cards.map((q) => (
                  <li key={q.id}>
                    <button
                      draggable
                      onDragStart={(e) => e.dataTransfer.setData("text/plain", q.id)}
                      onClick={() => setSelected(q)}
                      data-card={q.id}
                      className="border-line bg-elevated hover:border-accent-dim w-full cursor-grab rounded-md border p-3 text-left transition-colors duration-200"
                    >
                      <p className="text-ink text-sm font-medium">{q.name}</p>
                      <p className="text-ink-muted mt-0.5 truncate text-xs">
                        {q.company ? `${q.company} · ` : ""}
                        {q.email}
                      </p>
                      <p className="text-ink-muted mt-2 line-clamp-2 text-xs leading-relaxed">
                        {q.message}
                      </p>
                      <p className="text-ink-muted/60 mt-2 text-xs">
                        {timeAgo(q.createdAt)}
                        {q.notes.length > 0 ? ` · ${q.notes.length} note${q.notes.length > 1 ? "s" : ""}` : ""}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      {selected && (
        <aside
          role="dialog"
          aria-label={`Inquiry from ${selected.name}`}
          ref={drawerRef}
          tabIndex={-1}
          className="border-line bg-elevated fixed inset-y-0 right-0 z-50 w-full max-w-md overflow-y-auto border-l p-6 shadow-2xl focus:outline-none"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-ink text-xl font-semibold">{selected.name}</h2>
              <p className="text-ink-muted mt-1 text-sm">
                {selected.email}
                {selected.company ? ` · ${selected.company}` : ""}
              </p>
              {selected.budget && (
                <p className="text-ink-muted mt-1 text-sm">Budget: {selected.budget}</p>
              )}
              {selected.referrer && (
                <p className="text-ink-muted/60 mt-1 truncate text-xs">via {selected.referrer}</p>
              )}
            </div>
            <button
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="text-ink-muted hover:text-ink text-xl leading-none transition-colors duration-200"
            >
              ×
            </button>
          </div>

          <p className="text-ink border-line mt-5 rounded-md border p-4 text-sm leading-relaxed whitespace-pre-wrap">
            {selected.message}
          </p>

          {/* Keyboard/touch path for status changes — drag is mouse-only (WCAG 2.1.1). */}
          <label className="mt-5 block">
            <span className="text-ink-muted mb-2 block text-xs font-medium tracking-[0.15em] uppercase">
              Status
            </span>
            <select
              value={selected.status}
              onChange={(e) => {
                const status = e.target.value as Status;
                setSelected((s) => (s ? { ...s, status } : s));
                void moveTo(selected.id, status);
              }}
              className="border-line bg-base/40 text-ink w-full rounded-md border px-3 py-2 text-sm focus:border-accent-dim focus:outline-none"
            >
              {COLUMNS.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <h3 className="text-ink-muted mt-6 mb-2 text-xs font-medium tracking-[0.15em] uppercase">
            Notes
          </h3>
          <ul className="space-y-2">
            {selected.notes.map((n) => (
              <li key={n.id} className="border-line rounded-md border p-3">
                <p className="text-ink text-sm whitespace-pre-wrap">{n.body}</p>
                <p className="text-ink-muted/60 mt-1 text-xs">{timeAgo(n.createdAt)}</p>
              </li>
            ))}
            {selected.notes.length === 0 && (
              <li className="text-ink-muted text-sm">No notes yet.</li>
            )}
          </ul>
          <div className="mt-3 flex gap-2">
            <input
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && void addNote()}
              placeholder="Add a note…"
              className="border-line bg-base/40 text-ink flex-1 rounded-md border px-3 py-2 text-sm focus:border-accent-dim focus:outline-none"
            />
            <button
              onClick={() => void addNote()}
              className="bg-accent hover:bg-accent-dim rounded-md px-4 py-2 text-sm font-semibold text-[#0B0F1A] transition-colors duration-200"
            >
              Add
            </button>
          </div>
        </aside>
      )}
    </main>
  );
}
