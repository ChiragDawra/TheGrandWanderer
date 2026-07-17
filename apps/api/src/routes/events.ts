import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma.ts";
import { requireAuth } from "../middleware/auth.ts";
import { eventsLimiter } from "../middleware/rate-limit.ts";
import { validateBody } from "../middleware/validate.ts";

export const eventsRouter = Router();

/**
 * §4.3 self-hosted analytics. Deliberately privacy-light: no cookies, no
 * IP, no user agent stored — just event type, path, referrer, and an
 * optional project slug.
 */
const createSchema = z.object({
  type: z.enum(["page_view", "project_click"]),
  path: z.string().trim().min(1).max(300),
  referrer: z.string().trim().max(500).optional(),
  slug: z.string().trim().max(100).optional(),
});

eventsRouter.post(
  "/",
  eventsLimiter,
  validateBody(createSchema),
  async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof createSchema>;
    await prisma.analyticsEvent.create({
      data: {
        type: body.type,
        path: body.path,
        referrer: body.referrer || null,
        meta: body.slug ? { slug: body.slug } : undefined,
      },
    });
    res.status(201).json({ ok: true });
  }
);

const summaryQuery = z.object({ days: z.coerce.number().int().min(1).max(90).default(30) });

eventsRouter.get("/summary", requireAuth, async (req: Request, res: Response) => {
  const { days } = summaryQuery.parse(req.query);
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [daily, paths, referrers, projects, totals] = await Promise.all([
    prisma.$queryRaw<{ day: Date; views: bigint }[]>`
      SELECT date_trunc('day', "createdAt") AS day, count(*) AS views
      FROM "AnalyticsEvent" WHERE type = 'page_view' AND "createdAt" >= ${since}
      GROUP BY 1 ORDER BY 1`,
    prisma.$queryRaw<{ path: string; views: bigint }[]>`
      SELECT path, count(*) AS views
      FROM "AnalyticsEvent" WHERE type = 'page_view' AND "createdAt" >= ${since}
      GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
    prisma.$queryRaw<{ referrer: string; views: bigint }[]>`
      SELECT referrer, count(*) AS views
      FROM "AnalyticsEvent"
      WHERE type = 'page_view' AND referrer IS NOT NULL AND "createdAt" >= ${since}
      GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
    prisma.$queryRaw<{ slug: string; clicks: bigint }[]>`
      SELECT meta->>'slug' AS slug, count(*) AS clicks
      FROM "AnalyticsEvent"
      WHERE type = 'project_click' AND meta->>'slug' IS NOT NULL AND "createdAt" >= ${since}
      GROUP BY 1 ORDER BY 2 DESC LIMIT 10`,
    prisma.analyticsEvent.groupBy({
      by: ["type"],
      where: { createdAt: { gte: since } },
      _count: { _all: true },
    }),
  ]);

  // BigInt from raw aggregates won't JSON.stringify — normalize to Number.
  res.json({
    days,
    totals: Object.fromEntries(totals.map((t) => [t.type, t._count._all])),
    daily: daily.map((d) => ({ day: d.day, views: Number(d.views) })),
    paths: paths.map((p) => ({ path: p.path, views: Number(p.views) })),
    referrers: referrers.map((r) => ({ referrer: r.referrer, views: Number(r.views) })),
    projects: projects.map((p) => ({ slug: p.slug, clicks: Number(p.clicks) })),
  });
});
