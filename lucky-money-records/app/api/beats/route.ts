import { NextResponse } from "next/server";
import { getPublishedBeats } from "@/lib/db/queries";

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(Number(searchParams.get("limit") ?? "20"), 100);
    const beats = await getPublishedBeats(limit);
    return NextResponse.json({ beats });
  } catch (error) {
    console.error("Beats API error:", error);
    return NextResponse.json({ error: "Failed to fetch beats" }, { status: 500 });
  }
}
