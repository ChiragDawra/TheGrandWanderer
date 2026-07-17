import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

/** §4.2: zod on every input. 400s carry field messages only — no internals. */
export function validateBody<T extends z.ZodType>(schema: T) {
  return (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Validation failed",
        fields: z.flattenError(parsed.error).fieldErrors,
      });
      return;
    }
    req.body = parsed.data;
    next();
  };
}
