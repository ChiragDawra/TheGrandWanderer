import { createPrivateKey, createPublicKey, type KeyObject } from "node:crypto";
import jwt from "jsonwebtoken";
import { env } from "../env.ts";

/** §4.2: RS256, short-lived (~15 min) access tokens. Keys fail fast at boot. */
const ISSUER = "portfolio-api";
const AUDIENCE = "portfolio-admin";
export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;

function decodeKey(base64: string, kind: "private" | "public"): KeyObject {
  const pem = Buffer.from(base64, "base64").toString("utf8");
  return kind === "private" ? createPrivateKey(pem) : createPublicKey(pem);
}

const privateKey = decodeKey(env.JWT_PRIVATE_KEY_BASE64, "private");
const publicKey = decodeKey(env.JWT_PUBLIC_KEY_BASE64, "public");

export type AccessTokenPayload = { sub: string; email: string };

export function signAccessToken(payload: AccessTokenPayload): string {
  return jwt.sign({ email: payload.email }, privateKey, {
    algorithm: "RS256",
    subject: payload.sub,
    expiresIn: ACCESS_TOKEN_TTL_SECONDS,
    issuer: ISSUER,
    audience: AUDIENCE,
  });
}

export function verifyAccessToken(token: string): AccessTokenPayload {
  const decoded = jwt.verify(token, publicKey, {
    algorithms: ["RS256"], // pinned — no alg-confusion downgrade
    issuer: ISSUER,
    audience: AUDIENCE,
  }) as jwt.JwtPayload;
  return { sub: decoded.sub as string, email: decoded.email as string };
}
