import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, getCookieHeader, verifySessionToken, type SessionUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const token = req.cookies.get("session")?.value;
  const current = token ? await verifySessionToken(token) : null;
  if (!current) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const { jlptLevel, theme, name }: Partial<SessionUser> = body || {};

  const updated: SessionUser = {
    email: current.email,
    name: name ?? current.name,
    jlptLevel: (jlptLevel as SessionUser["jlptLevel"]) ?? current.jlptLevel,
    theme: (theme as SessionUser["theme"]) ?? current.theme,
  };

  const newToken = await createSessionToken(updated);
  const res = NextResponse.json({ user: updated });
  res.headers.set("Set-Cookie", getCookieHeader("session", newToken, { maxAgeSeconds: 60 * 60 * 24 * 30 }));
  return res;
}
