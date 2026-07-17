"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

const inputClasses =
  "border-line bg-elevated/40 text-ink w-full rounded-md border px-4 py-3 text-sm transition-colors duration-200 focus:border-accent-dim focus:outline-none";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Already authenticated? Straight to the pipeline.
  useEffect(() => {
    apiFetch("/auth/me").then((res) => {
      if (res.ok) router.replace("/admin/pipeline");
    });
  }, [router]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setBusy(true);
    setError("");
    const res = await apiFetch("/auth/login", { method: "POST", body: JSON.stringify(data) });
    setBusy(false);
    if (res.ok) {
      router.replace("/admin/pipeline");
    } else {
      setError(
        res.status === 429
          ? "Too many attempts — wait 15 minutes."
          : "Invalid email or password."
      );
    }
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
        <h1 className="font-display text-ink text-2xl font-semibold tracking-tight">Admin</h1>
        <label className="block">
          <span className="text-ink-muted mb-2 block text-xs tracking-[0.15em] uppercase">
            Email
          </span>
          <input name="email" type="email" required autoComplete="username" className={inputClasses} />
        </label>
        <label className="block">
          <span className="text-ink-muted mb-2 block text-xs tracking-[0.15em] uppercase">
            Password
          </span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className={inputClasses}
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="bg-accent hover:bg-accent-dim w-full rounded-full px-7 py-3 text-sm font-semibold text-[#0B0F1A] transition-colors duration-200 disabled:cursor-wait disabled:opacity-60"
        >
          {busy ? "Signing in…" : "Sign in"}
        </button>
        <p
          aria-live="polite"
          className={`text-sm text-red-400 transition-opacity duration-300 ${error ? "opacity-100" : "opacity-0"}`}
        >
          {error}
        </p>
      </form>
    </main>
  );
}
