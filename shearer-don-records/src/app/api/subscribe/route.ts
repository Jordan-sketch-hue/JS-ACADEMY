import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    // TODO: persist to sdr_fan_subscriptions via Neon once DATABASE_URL is set
    // For now log and return success so the UI flow works
    console.log("[SDR Subscribe]", email, new Date().toISOString());

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
