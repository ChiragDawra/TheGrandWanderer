import { Router, type Request, type Response } from "express";
import { z } from "zod";
import { InquiryStatus } from "@prisma/client";
import { prisma } from "../lib/prisma.ts";
import { sendInquiryEmails } from "../lib/email.ts";
import { requireAuth } from "../middleware/auth.ts";
import { contactLimiter } from "../middleware/rate-limit.ts";
import { validateBody } from "../middleware/validate.ts";
import { logger } from "../logger.ts";

export const inquiriesRouter = Router();

const createSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().max(200),
  company: z.string().trim().max(100).optional(),
  budget: z.string().trim().max(100).optional(),
  message: z.string().trim().min(10).max(2000),
  referrer: z.string().trim().max(500).optional(),
  // Honeypot: humans never see or fill this field. Any value is accepted
  // by the schema on purpose — rejection would reveal the trap; the route
  // handler silently drops trips instead.
  website: z.string().max(500).optional(),
});

/** Public: contact form → validated → stored → emails fired (§4.3). */
inquiriesRouter.post(
  "/",
  contactLimiter,
  validateBody(createSchema),
  async (req: Request, res: Response) => {
    const body = req.body as z.infer<typeof createSchema>;

    // Honeypot tripped: pretend success, store nothing.
    if (body.website) {
      logger.warn({ email: body.email }, "honeypot tripped — inquiry dropped");
      res.status(201).json({ ok: true });
      return;
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        name: body.name,
        email: body.email,
        company: body.company || null,
        budget: body.budget || null,
        message: body.message,
        referrer: body.referrer || null,
      },
    });

    await sendInquiryEmails(inquiry);
    res.status(201).json({ ok: true, id: inquiry.id });
  }
);

/** Admin: full pipeline list, newest first, notes included (§4.3 Kanban). */
inquiriesRouter.get("/", requireAuth, async (_req: Request, res: Response) => {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { notes: { orderBy: { createdAt: "asc" } } },
  });
  res.json({ inquiries });
});

const statusSchema = z.object({ status: z.enum(InquiryStatus) });

/** Admin: drag-to-update status (manual, per Chirag's Won/Lost decision). */
inquiriesRouter.patch(
  "/:id",
  requireAuth,
  validateBody(statusSchema),
  async (req: Request, res: Response) => {
    const { status } = req.body as z.infer<typeof statusSchema>;
    try {
      const inquiry = await prisma.inquiry.update({
        where: { id: req.params.id as string },
        data: { status },
      });
      res.json({ inquiry });
    } catch {
      res.status(404).json({ error: "Not Found" });
    }
  }
);

const noteSchema = z.object({ body: z.string().trim().min(1).max(2000) });

/** Admin: notes per inquiry (§4.3). */
inquiriesRouter.post(
  "/:id/notes",
  requireAuth,
  validateBody(noteSchema),
  async (req: Request, res: Response) => {
    const { body } = req.body as z.infer<typeof noteSchema>;
    try {
      const note = await prisma.inquiryNote.create({
        data: { inquiryId: req.params.id as string, body },
      });
      res.status(201).json({ note });
    } catch {
      res.status(404).json({ error: "Not Found" });
    }
  }
);
