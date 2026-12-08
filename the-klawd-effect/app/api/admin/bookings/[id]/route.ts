import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { sendBookingConfirmation, sendCancellationNotice } from '@/lib/email'
import type { BookingRecord } from '@/lib/booking'
import { requireAdmin } from '@/lib/auth'

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authResult = await requireAdmin()
  if (authResult instanceof NextResponse) return authResult
  const { id } = await params
  const rows = await sql`SELECT * FROM klawd_bookings WHERE id = ${id}` as unknown as BookingRecord[]
  if (!rows.length) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json(rows[0])
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const authResult = await requireAdmin()
  if (authResult instanceof NextResponse) return authResult
  const { id } = await params
  const body = await req.json()
  const { status, deposit_paid, staff_notes } = body

  const existing = await sql`SELECT * FROM klawd_bookings WHERE id = ${id}` as unknown as BookingRecord[]
  if (!existing.length) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const booking = existing[0]
  const hasStatus = status !== undefined && status !== booking.status
  const hasDeposit = deposit_paid !== undefined
  const hasNotes = staff_notes !== undefined

  if (!hasStatus && !hasDeposit && !hasNotes) return NextResponse.json(booking)

  const updated = await sql`
    UPDATE klawd_bookings SET
      status = ${hasStatus ? status : booking.status},
      deposit_paid = ${hasDeposit ? Number(deposit_paid) : booking.deposit_paid},
      staff_notes = ${hasNotes ? staff_notes : (booking.staff_notes ?? null)},
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  ` as unknown as BookingRecord[]

  const result = updated[0]

  if (hasStatus) {
    if (status === 'confirmed') sendBookingConfirmation(result).catch(console.error)
    if (status === 'cancelled') sendCancellationNotice(result).catch(console.error)
  }

  return NextResponse.json(result)
}
