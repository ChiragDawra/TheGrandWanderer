import { randomUUID } from "node:crypto";
import { Router, type Request, type Response } from "express";
import bcrypt from "bcrypt";
import { z } from "zod";
import { prisma } from "../lib/prisma.ts";
import { signAccessToken, ACCESS_TOKEN_TTL_SECONDS } from "../lib/jwt.ts";
import { generateRefreshToken, hashRefreshToken, REFRESH_TOKEN_TTL_MS } from "../lib/tokens.ts";
import { ACCESS_COOKIE, requireAuth } from "../middleware/auth.ts";
import { loginLimiter } from "../middleware/rate-limit.ts";
import { validateBody } from "../middleware/validate.ts";
import { isProd } from "../env.ts";
import { logger } from "../logger.ts";

export const authRouter = Router();

const REFRESH_COOKIE = "refresh_token";
// §4.2: httpOnly + SameSite=Strict always; Secure in production (dev runs
// plain http). Refresh cookie is path-scoped to /auth only.
const cookieBase = { httpOnly: true, sameSite: "strict", secure: isProd } as const;

// Compared against when the user doesn't exist — keeps login timing flat
// so emails can't be enumerated.
const DUMMY_HASH = bcrypt.hashSync(randomUUID(), 12);

function setAuthCookies(res: Response, accessToken: string, refreshToken: string) {
  res.cookie(ACCESS_COOKIE, accessToken, {
    ...cookieBase,
    path: "/",
    maxAge: ACCESS_TOKEN_TTL_SECONDS * 1000,
  });
  res.cookie(REFRESH_COOKIE, refreshToken, {
    ...cookieBase,
    path: "/auth",
    maxAge: REFRESH_TOKEN_TTL_MS,
  });
}

function clearAuthCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, { ...cookieBase, path: "/" });
  res.clearCookie(REFRESH_COOKIE, { ...cookieBase, path: "/auth" });
}

async function issueRefreshToken(userId: string, familyId: string) {
  const token = generateRefreshToken();
  await prisma.refreshToken.create({
    data: {
      tokenHash: hashRefreshToken(token),
      familyId,
      userId,
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
    },
  });
  return token;
}

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(200),
});

authRouter.post(
  "/login",
  loginLimiter,
  validateBody(loginSchema),
  async (req: Request, res: Response) => {
    const { email, password } = req.body as z.infer<typeof loginSchema>;
    const user = await prisma.adminUser.findUnique({ where: { email } });
    const valid = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
    if (!user || !valid) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const refreshToken = await issueRefreshToken(user.id, randomUUID());
    setAuthCookies(res, signAccessToken({ sub: user.id, email: user.email }), refreshToken);
    res.json({ email: user.email });
  }
);

authRouter.post("/refresh", async (req: Request, res: Response) => {
  const presented = (req.cookies as Record<string, string | undefined>)[REFRESH_COOKIE];
  if (!presented) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const record = await prisma.refreshToken.findUnique({
    where: { tokenHash: hashRefreshToken(presented) },
    include: { user: true },
  });

  if (!record) {
    clearAuthCookies(res);
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  // Rotation reuse detection (§4.2): a revoked token being replayed means
  // the family may be stolen — kill every token in it.
  if (record.revokedAt) {
    await prisma.refreshToken.updateMany({
      where: { familyId: record.familyId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    logger.warn({ familyId: record.familyId }, "refresh token reuse detected — family revoked");
    clearAuthCookies(res);
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (record.expiresAt < new Date()) {
    clearAuthCookies(res);
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  // Rotate: revoke the presented token, issue a fresh one in the family.
  await prisma.refreshToken.update({
    where: { id: record.id },
    data: { revokedAt: new Date() },
  });
  const nextToken = await issueRefreshToken(record.userId, record.familyId);
  setAuthCookies(
    res,
    signAccessToken({ sub: record.userId, email: record.user.email }),
    nextToken
  );
  res.json({ email: record.user.email });
});

authRouter.post("/logout", async (req: Request, res: Response) => {
  const presented = (req.cookies as Record<string, string | undefined>)[REFRESH_COOKIE];
  if (presented) {
    await prisma.refreshToken.updateMany({
      where: { tokenHash: hashRefreshToken(presented), revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
  clearAuthCookies(res);
  res.status(204).end();
});

authRouter.get("/me", requireAuth, (req: Request, res: Response) => {
  res.json({ email: req.auth!.email });
});
