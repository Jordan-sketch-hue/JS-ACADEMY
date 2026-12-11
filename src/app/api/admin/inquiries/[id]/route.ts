export const runtime = "edge";

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";
import { verifySessionToken, COOKIE } from "@/lib/admin-auth";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const jar = await cookies();
    const token = jar.get(COOKIE)?.value;
    if (!token || !(await verifySessionToken(token)))
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });

    const { id } = await params;
    const body = await req.json();
    if (!["new", "responded", "closed"].includes(body.status))
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });

    const db = sql();
    await db`update inquiries set status = ${body.status} where id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not update inquiry." }, { status: 500 });
  }
}
