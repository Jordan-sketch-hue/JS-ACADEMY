export const runtime = "edge";

import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";

const schema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(7).max(40),
  email: z.string().email().max(254).optional().or(z.literal("")),
  customer_type: z.string().min(1).max(80),
  pest: z.string().min(2).max(180),
  product: z.string().max(180).optional(),
  location: z.string().min(2).max(120),
  message: z.string().min(8).max(3000),
});

export async function POST(req: Request) {
  try {
    const raw = await req.json();
    const parsed = schema.safeParse(raw);
    if (!parsed.success)
      return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });

    const d = parsed.data;
    const db = sql();
    await db`
      insert into inquiries (name, phone, email, customer_type, pest, product, location, message)
      values (${d.name}, ${d.phone}, ${d.email || null}, ${d.customer_type},
              ${d.pest}, ${d.product || null}, ${d.location}, ${d.message})
    `;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Inquiry submission failed", e);
    return NextResponse.json(
      { error: "We couldn't save your inquiry. Please contact us on WhatsApp." },
      { status: 500 }
    );
  }
}
