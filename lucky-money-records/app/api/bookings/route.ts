import { NextResponse } from "next/server";
import { createBooking } from "@/lib/db/queries";
import { sendBookingAcknowledgement } from "@/lib/email";

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const full_name = `${formData.get("firstName") ?? ""} ${formData.get("lastName") ?? ""}`.trim();
    const email = formData.get("email") as string;
    const artist_name = (formData.get("artistName") as string) || undefined;
    const whatsapp = (formData.get("phone") as string) || undefined;
    const service_id = formData.get("serviceId") as string;
    const preferred_date = (formData.get("preferredDate") as string) || "";
    const preferred_time = (formData.get("preferredTime") as string) || "TBD";
    const project_description = (formData.get("notes") as string) || undefined;
    const consent = formData.get("consent") === "true";

    if (!full_name || !email || !service_id) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const booking = await createBooking({
      service_id,
      full_name,
      artist_name,
      email,
      whatsapp,
      preferred_date,
      preferred_time,
      project_description,
      consent,
    });

    await sendBookingAcknowledgement({
      full_name,
      email,
      service_name: service_id,
      preferred_date,
      preferred_time,
    }).catch(() => null);

    return NextResponse.redirect(new URL("/book?success=1", request.url));
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json({ error: "Failed to submit booking" }, { status: 500 });
  }
}
