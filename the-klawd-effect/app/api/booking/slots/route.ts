import { NextRequest, NextResponse } from 'next/server'
import { getAvailableSlots } from '@/lib/booking'

export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get('date')
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ error: 'Invalid date' }, { status: 400 })
  }
  try {
    const slots = await getAvailableSlots(date)
    return NextResponse.json({ slots })
  } catch {
    return NextResponse.json({ slots: [] })
  }
}
