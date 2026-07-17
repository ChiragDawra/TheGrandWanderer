import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import { Redis } from "ioredis";
import { env, isProd } from "../env.ts";

/**
 * §4.2: Redis-backed limiting (Upstash) so limits hold across instances.
 * Dev without REDIS_URL uses the in-memory store; production without
 * REDIS_URL refuses to boot rather than silently degrading.
 */
let redis: Redis | undefined;

function makeStore(prefix: string) {
  if (!env.REDIS_URL) {
    if (isProd) {
      throw new Error("REDIS_URL is required in production (§4.2 cross-instance rate limiting)");
    }
    return undefined; // dev fallback: in-memory
  }
  redis ??= new Redis(env.REDIS_URL);
  const client = redis;
  return new RedisStore({
    prefix,
    sendCommand: (command, ...args) => client.call(command, ...args) as never,
  });
}

const common = {
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests" },
} as const;

/** Whole-API cap per IP; /health is exempted where it's mounted. */
export const globalLimiter = rateLimit({
  ...common,
  windowMs: 15 * 60 * 1000,
  limit: 300,
  store: makeStore("rl:global:"),
  skip: (req) => req.path === "/health",
});

/** §4.2: stricter on login. */
export const loginLimiter = rateLimit({
  ...common,
  windowMs: 15 * 60 * 1000,
  limit: 5,
  store: makeStore("rl:login:"),
});

/** §4.2: stricter on the public contact endpoint (mounted in Sprint 5). */
export const contactLimiter = rateLimit({
  ...common,
  windowMs: 60 * 60 * 1000,
  limit: 5,
  store: makeStore("rl:contact:"),
});

/** Public analytics ingestion — roomy enough for real browsing, spam-capped. */
export const eventsLimiter = rateLimit({
  ...common,
  windowMs: 15 * 60 * 1000,
  limit: 120,
  store: makeStore("rl:events:"),
});
