export const runtime = "edge";

import { NextResponse } from "next/server";
import { createSessionToken, cookieOptions, COOKIE } from "@/lib/admin-auth";

export async function POST(req: Request) {
  const { password } = await req.json().catch(() => ({ password: "" }));
  const expected = process.env.ADMIN_PASSWORD;

  if (!expected || !password || password !== expected)
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });

  const token = await createSessionToken();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, token, cookieOptions());
  return res;
}
