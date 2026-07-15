import { createHash, randomBytes } from "node:crypto";

import { getPublicSiteUrl } from "@/lib/site-url";

export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function generateToken(): string {
  return randomBytes(32).toString("base64url");
}

export function buildAccessUrl(token: string): string {
  return `${getPublicSiteUrl()}/acesso/${token}`;
}
