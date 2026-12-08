import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@/lib/db'
import { getAvailableSlots } from '@/lib/booking'
import { sendBookingReceived } from '@/lib/email'
import type { BookingRecord } from '@/lib/booking'
import { SERVICES } from '@/lib/constants'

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

  // Reject past dates
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const requested = new Date(appointment_date + 'T00:00:00')
  if (requested < today) {
    return NextResponse.json({ error: 'Appointment date cannot be in the past.' }, { status: 400 })
  }

  // Validate service slug
  if (!SERVICES.find(s => s.slug === service_slug)) {
    return NextResponse.json({ error: 'Invalid service.' }, { status: 400 })
  }

  // Validate slot against business hours, blocked dates, and existing bookings
  const slots = await getAvailableSlots(appointment_date)
  const slot = slots.find(s => s.time === appointment_time)
  if (!slot) {
    return NextResponse.json({ error: 'That time slot is not available on this date.' }, { status: 409 })
  }
  if (!slot.available) {
    return NextResponse.json({ error: 'That slot is no longer available. Please choose another time.' }, { status: 409 })
  }

  // Atomic insert — unique index on (appointment_date, appointment_time) WHERE status NOT IN ('cancelled')
  // prevents double-booking under concurrent requests; ON CONFLICT returns nothing if the slot was just taken
  let inserted: BookingRecord[]
  try {
    inserted = await sql`
      INSERT INTO klawd_bookings
        (service_slug, appointment_date, appointment_time, full_name, email,
         phone, instagram_handle, nail_shape, nail_length, design_notes, status)
      VALUES
        (${service_slug}, ${appointment_date}, ${appointment_time}, ${full_name}, ${email},
         ${phone || null}, ${instagram_handle || null}, ${nail_shape || null},
         ${nail_length || null}, ${design_notes || null}, 'pending')
      ON CONFLICT DO NOTHING
      RETURNING *
    ` as unknown as BookingRecord[]
  } catch {
    return NextResponse.json({ error: 'That slot was just taken. Please choose another time.' }, { status: 409 })
  }

  if (!inserted.length) {
    return NextResponse.json({ error: 'That slot was just taken. Please choose another time.' }, { status: 409 })
  }

  const booking = inserted[0]

  // Send pending-acknowledgment email (non-blocking)
  sendBookingReceived(booking).catch(console.error)

  return NextResponse.json({ booking_ref: booking.booking_ref }, { status: 201 })
}
