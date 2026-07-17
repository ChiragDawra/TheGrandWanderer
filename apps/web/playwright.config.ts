import { defineConfig } from "@playwright/test";

/**
 * §8 smoke suite. Boots both servers if they aren't already running
 * (reuseExistingServer) — the API needs local Postgres up and apps/api/.env
 * present. Note: repeated runs within an hour can trip the contact rate
 * limiter unless the API (in-memory store) is restarted.
 */
export default defineConfig({
  testDir: "./e2e",
  timeout: 60_000,
  retries: 0,
  use: {
    baseURL: "http://localhost:3000",
    viewport: { width: 1440, height: 900 },
  },
  webServer: [
    {
      command: "node --env-file=.env src/index.ts",
      cwd: "../api",
      port: 4000,
      reuseExistingServer: true,
    },
    {
      command: "pnpm start",
      port: 3000,
      reuseExistingServer: true,
    },
  ],
});
