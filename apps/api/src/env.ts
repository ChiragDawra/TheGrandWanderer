import { z } from "zod";

/**
 * Environment is validated at boot (§4.2: zod for all input — env included).
 * Only variables the API currently consumes are validated here; DATABASE_URL,
 * JWT keys, REDIS_URL, RESEND_API_KEY get added to this schema in Sprints 4–5
 * when the code that uses them lands.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.url().default("http://localhost:3000"),
});

export const env = envSchema.parse(process.env);
export const isProd = env.NODE_ENV === "production";
