import { pino } from "pino";
import { env } from "./env.ts";

/** §4.2: structured logs, and no tokens/passwords/cookies ever logged. */
export const logger = pino({
  level: env.NODE_ENV === "production" ? "info" : "debug",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      'res.headers["set-cookie"]',
      "*.password",
      "*.token",
    ],
    censor: "[REDACTED]",
  },
});
