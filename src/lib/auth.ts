import { SignJWT, jwtVerify } from "jose";

const DEFAULT_SECRET = "dev-secret-change-me-please-very-long-string-0123456789";
const encoder = new TextEncoder();

const secret = (process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || DEFAULT_SECRET).slice(0, 64);

export type SessionUser = {
  email: string;
  name?: string;
  jlptLevel: "N5" | "N4" | "N3" | "N2" | "N1";
  theme?: "light" | "dark" | "system";
};

export async function createSessionToken(user: SessionUser, maxAgeDays = 30): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + maxAgeDays * 24 * 60 * 60;
  return await new SignJWT({ user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(exp)
    .sign(encoder.encode(secret));
}

export async function verifySessionToken(token: string): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify(token, encoder.encode(secret));
    const user = (payload as any).user as SessionUser | undefined;
    if (!user || !user.email) return null;
    return user;
  } catch {
    return null;
  }
}

export function getCookieHeader(name: string, value: string, options: { maxAgeSeconds?: number; path?: string } = {}): string {
  const parts = [
    `${name}=${value}`,
    `Path=${options.path || "/"}`,
    "HttpOnly",
    "SameSite=Lax",
  ];
  if (process.env.NODE_ENV === "production") parts.push("Secure");
  if (options.maxAgeSeconds) parts.push(`Max-Age=${options.maxAgeSeconds}`);
  return parts.join("; ");
}
