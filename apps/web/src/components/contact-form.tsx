"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";

type FormStatus = "idle" | "submitting" | "sent" | "error";

const inputClasses =
  "border-line bg-elevated/40 text-ink placeholder:text-ink-muted/60 w-full rounded-md border px-4 py-3 text-sm transition-colors duration-200 focus:border-accent-dim focus:outline-none";

/** Contact form → POST /api/inquiries. State changes are CSS transitions. */
export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await apiFetch("/api/inquiries", {
        method: "POST",
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          company: data.company || undefined,
          budget: data.budget || undefined,
          message: data.message,
          referrer: document.referrer || undefined,
          website: data.website, // honeypot
        }),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(
          res.status === 429
            ? "Too many messages from this connection — please try again later."
            : (body?.error ?? "Something went wrong.")
        );
      }
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div
        className="border-line bg-elevated/40 rounded-lg border p-8 duration-500 starting:opacity-0"
        style={{ transition: "opacity var(--duration-slow) var(--ease-out-soft)" }}
        role="status"
      >
        <p className="font-display text-ink text-2xl font-semibold">Message sent.</p>
        <p className="text-ink-muted mt-3">
          [PLACEHOLDER: confirmation copy + response-time promise — §5, your words]
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" aria-label="Contact form">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-ink-muted mb-2 block text-xs tracking-[0.15em] uppercase">
            Name *
          </span>
          <input name="name" required minLength={2} maxLength={100} className={inputClasses} />
        </label>
        <label className="block">
          <span className="text-ink-muted mb-2 block text-xs tracking-[0.15em] uppercase">
            Email *
          </span>
          <input name="email" type="email" required maxLength={200} className={inputClasses} />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-ink-muted mb-2 block text-xs tracking-[0.15em] uppercase">
            Company
          </span>
          <input name="company" maxLength={100} className={inputClasses} />
        </label>
        <label className="block">
          <span className="text-ink-muted mb-2 block text-xs tracking-[0.15em] uppercase">
            Budget
          </span>
          <input
            name="budget"
            maxLength={100}
            placeholder="e.g. $2–5k"
            className={inputClasses}
          />
        </label>
      </div>
      <label className="block">
        <span className="text-ink-muted mb-2 block text-xs tracking-[0.15em] uppercase">
          Project *
        </span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          placeholder="What are you building, and when do you need it?"
          className={inputClasses}
        />
      </label>

      {/* Honeypot — visually removed, still in the accessibility-safe way */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex items-center gap-5 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="bg-accent hover:bg-accent-dim rounded-full px-7 py-3 text-sm font-semibold text-[#0B0F1A] transition-colors duration-200 disabled:cursor-wait disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        <p
          aria-live="polite"
          className={`text-sm text-red-400 transition-opacity duration-300 ${status === "error" ? "opacity-100" : "opacity-0"}`}
        >
          {errorMsg}
        </p>
      </div>
    </form>
  );
}
