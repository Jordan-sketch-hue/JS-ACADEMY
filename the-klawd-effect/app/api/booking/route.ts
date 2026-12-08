import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { sendBookingConfirmation } from '@/lib/email'
import type { BookingRecord } from '@/lib/booking'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const {
    service_slug, appointment_date, appointment_time,
    full_name, email, phone, instagram_handle,
    nail_shape, nail_length, design_notes,
  } = body

  if (!service_slug || !appointment_date || !appointment_time || !full_name || !email) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Confirm slot is still available
  const conflict = await sql`
    SELECT id FROM klawd_bookings
    WHERE appointment_date = ${appointment_date}
    AND appointment_time = ${appointment_time}
    AND status NOT IN ('cancelled')
  ` as unknown as { id: string }[]

  if (conflict.length > 0) {
    return NextResponse.json({ error: 'That slot was just taken. Please choose another time.' }, { status: 409 })
  }

  const result = await sql`
    INSERT INTO klawd_bookings
      (service_slug, appointment_date, appointment_time, full_name, email,
       phone, instagram_handle, nail_shape, nail_length, design_notes, status)
    VALUES
      (${service_slug}, ${appointment_date}, ${appointment_time}, ${full_name}, ${email},
       ${phone || null}, ${instagram_handle || null}, ${nail_shape || null},
       ${nail_length || null}, ${design_notes || null}, 'pending')
    RETURNING *
  ` as unknown as BookingRecord[]

  const booking = result[0]

  // Send confirmation email (non-blocking)
  sendBookingConfirmation(booking).catch(console.error)

  return NextResponse.json({ booking_ref: booking.booking_ref }, { status: 201 })
}
