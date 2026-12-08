import { sql } from './db'

export interface TimeSlot {
  time: string   // "HH:MM"
  available: boolean
}

export interface BookingRecord {
  id: string
  booking_ref: string
  full_name: string
  email: string
  phone: string | null
  instagram_handle: string | null
  service_slug: string
  nail_shape: string | null
  nail_length: string | null
  design_notes: string | null
  appointment_date: string
  appointment_time: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show'
  deposit_required: number
  deposit_paid: number
  deposit_paid_at: string | null
  reminder_sent_at: string | null
  confirmation_sent_at: string | null
  cancellation_reason: string | null
  staff_notes: string | null
  created_at: string
  updated_at: string
}

export interface BusinessHours {
  day_of_week: number
  open_time: string
  close_time: string
  slot_duration_mins: number
  is_open: boolean
}

function generateSlots(openTime: string, closeTime: string, durationMins: number): string[] {
  const slots: string[] = []
  const [oh, om] = openTime.split(':').map(Number)
  const [ch, cm] = closeTime.split(':').map(Number)
  let current = oh * 60 + om
  const end = ch * 60 + cm

  while (current + durationMins <= end) {
    const h = Math.floor(current / 60).toString().padStart(2, '0')
    const m = (current % 60).toString().padStart(2, '0')
    slots.push(`${h}:${m}`)
    current += durationMins
  }
  return slots
}

export async function getAvailableSlots(dateStr: string): Promise<TimeSlot[]> {
  const date = new Date(dateStr + 'T00:00:00')
  const dow = date.getDay()

  const hours = await sql`
    SELECT * FROM klawd_business_hours WHERE day_of_week = ${dow}
  ` as unknown as BusinessHours[]

  if (!hours.length || !hours[0].is_open) return []

  const { open_time, close_time, slot_duration_mins } = hours[0]
  const allSlots = generateSlots(open_time, close_time, slot_duration_mins)

  // Get booked slots for this date
  const booked = await sql`
    SELECT appointment_time FROM klawd_bookings
    WHERE appointment_date = ${dateStr}
    AND status NOT IN ('cancelled')
  ` as unknown as { appointment_time: string }[]

  // Get blocked slots for this date
  const blocked = await sql`
    SELECT start_time, end_time FROM klawd_blocked_slots
    WHERE blocked_date = ${dateStr}
  ` as unknown as { start_time: string | null; end_time: string | null }[]

  // Check if whole day blocked
  const wholeDayBlocked = blocked.some(b => !b.start_time)
  if (wholeDayBlocked) return allSlots.map(t => ({ time: t, available: false }))

  const bookedTimes = new Set(booked.map(b => b.appointment_time.slice(0, 5)))

  return allSlots.map(slot => {
    const slotMins = parseInt(slot.split(':')[0]) * 60 + parseInt(slot.split(':')[1])
    const isBlocked = blocked.some(b => {
      if (!b.start_time || !b.end_time) return false
      const [sh, sm] = b.start_time.split(':').map(Number)
      const [eh, em] = b.end_time.split(':').map(Number)
      return slotMins >= sh * 60 + sm && slotMins < eh * 60 + em
    })
    return {
      time: slot,
      available: !bookedTimes.has(slot) && !isBlocked,
    }
  })
}
