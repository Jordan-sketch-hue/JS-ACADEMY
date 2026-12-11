import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { sendEmail } from "@/lib/email";

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const beatId = formData.get("beatId") as string | null;
    const licenseId = formData.get("licenseId") as string;
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const artistName = formData.get("artistName") as string;
    const intendedUse = (formData.get("intendedUse") as string) || null;

    if (!licenseId || !firstName || !lastName || !email || !artistName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await getSql()`
      INSERT INTO lmr_beat_license_inquiries
        (beat_id, license_tier_id, first_name, last_name, email, artist_name, intended_use, status)
      VALUES
        (${beatId || null}, ${licenseId}, ${firstName}, ${lastName}, ${email}, ${artistName}, ${intendedUse}, 'pending')
    `;

    await sendEmail({
      to: email,
      subject: "Beat License Inquiry Received — Lucky Money Records",
      html: `<p>Hi ${firstName},</p><p>We received your beat licensing inquiry and will respond within 24–48 hours.</p><p>Lucky Money Records</p>`,
    }).catch(() => null);

    return NextResponse.redirect(new URL("/beat-licensing?success=1", request.url));
  } catch (error) {
    console.error("License inquiry error:", error);
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 });
  }
}
