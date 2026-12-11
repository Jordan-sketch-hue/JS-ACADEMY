import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    const formData = body ? null : await request.formData().catch(() => null);
    const email = (body?.email ?? formData?.get("email")) as string | null;

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    await getSql()`
      INSERT INTO lmr_newsletter_subscribers (email, status)
      VALUES (${email}, 'active')
      ON CONFLICT (email) DO UPDATE SET status = 'active', updated_at = NOW()
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Subscribe error:", error);
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}
