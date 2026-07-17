import { STATUS_CODES } from "node:http";
import express, { type NextFunction, type Request, type Response } from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import { pinoHttp } from "pino-http";
import { env, isProd } from "./env.ts";
import { logger } from "./logger.ts";
import { globalLimiter } from "./middleware/rate-limit.ts";
import { authRouter } from "./routes/auth.ts";
import { inquiriesRouter } from "./routes/inquiries.ts";
import { eventsRouter } from "./routes/events.ts";

interface HttpError extends Error {
  status?: number;
  statusCode?: number;
}

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  // Behind Render/Railway proxy in production — required for real client IPs
  // once rate limiting lands (Sprint 4).
  app.set("trust proxy", 1);

  app.use(helmet());
  // §4.2: CORS locked to the frontend origin only.
  app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
  // §4.2: body size limit.
  app.use(express.json({ limit: "100kb" }));
  app.use(cookieParser());
  app.use(pinoHttp({ logger }));
  // §4.2: rate limiting on everything but /health.
  app.use(globalLimiter);

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.use("/auth", authRouter);
  app.use("/api/inquiries", inquiriesRouter);
  app.use("/api/events", eventsRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: "Not Found" });
  });

  // §4.2: central error handler — full error is logged server-side, but the
  // response never carries a stack trace or internal message in production.
  app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
    const e = err as HttpError;
    const status = e.status ?? e.statusCode ?? 500;
    logger.error({ err: e, path: req.path, status }, "request failed");

    const body: { error: string; detail?: string } = {
      error: STATUS_CODES[status] ?? "Error",
    };
    if (!isProd && e instanceof Error) {
      body.detail = e.message;
    }
    res.status(status).json(body);
  });

  return app;
}
