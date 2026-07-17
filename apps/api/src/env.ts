import { z } from "zod";

/**
 * Environment is validated at boot (§4.2: zod for all input — env included).
 * RESEND_API_KEY / NOTIFY_EMAIL join the schema in Sprint 5 with the code
 * that consumes them.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.url().default("http://localhost:3000"),
  DATABASE_URL: z.string().startsWith("postgres"),
  JWT_PRIVATE_KEY_BASE64: z.string().min(1),
  JWT_PUBLIC_KEY_BASE64: z.string().min(1),
  // Optional in dev (in-memory rate-limit store); REQUIRED in production —
  // enforced with a hard boot failure in middleware/rate-limit.ts.
  REDIS_URL: z.string().optional(),
  // Sprint 5: unset ⇒ email sending is stubbed to structured logs.
  RESEND_API_KEY: z.string().optional(),
  NOTIFY_EMAIL: z.email().optional(),
});

export const env = envSchema.parse(process.env);
export const isProd = env.NODE_ENV === "production";
