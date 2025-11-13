import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, getCookieHeader, type SessionUser } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { email, password, name, jlptLevel }: { email?: string; password?: string; name?: string; jlptLevel?: SessionUser["jlptLevel"]; } = body || {};

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }

  const level: SessionUser["jlptLevel"] = jlptLevel || "N5";

  // Demonstration-only: accept any email/password, create session
  const user: SessionUser = { email: email.toLowerCase(), name: name || email.split("@")[0], jlptLevel: level, theme: "system" };
  const token = await createSessionToken(user);
  const res = NextResponse.json({ ok: true, user });
  res.headers.set("Set-Cookie", getCookieHeader("session", token, { maxAgeSeconds: 60 * 60 * 24 * 30 }));
  return res;
}
