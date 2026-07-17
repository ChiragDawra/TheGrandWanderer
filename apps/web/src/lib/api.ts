export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
const API = API_BASE;

/**
 * Cookie-credentialed fetch against the Express API. On a 401 it attempts
 * one silent /auth/refresh (rotating refresh token) and retries.
 */
export async function apiFetch(
  path: string,
  init: RequestInit = {},
  retry = true
): Promise<Response> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init.headers },
  });
  if (res.status === 401 && retry && !path.startsWith("/auth/")) {
    const refreshed = await fetch(`${API}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });
    if (refreshed.ok) return apiFetch(path, init, false);
  }
  return res;
}
