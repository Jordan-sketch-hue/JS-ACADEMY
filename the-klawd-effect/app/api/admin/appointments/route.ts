import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { sql } from '@/lib/db'

export async function GET(req: NextRequest) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const appointments = await sql`
    SELECT ar.*, c.full_name, c.instagram_handle
    FROM klawd_appointment_records ar
    LEFT JOIN klawd_clients c ON ar.client_id = c.id
    ORDER BY ar.appointment_date DESC
    LIMIT 100
  `
  return NextResponse.json(appointments)
}

export async function POST(req: NextRequest) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const {
    client_id, appointment_date, service_type, nail_shape, nail_length,
    design_description, amount_charged, status, notes,
  } = body

  if (!client_id || !appointment_date || !service_type) {
    return NextResponse.json({ error: 'client_id, appointment_date, service_type are required' }, { status: 400 })
  }

  const result = await sql`
    INSERT INTO klawd_appointment_records
      (client_id, appointment_date, service_type, nail_shape, nail_length, design_description, amount_charged, status, notes)
    VALUES
      (${client_id}, ${appointment_date}, ${service_type}, ${nail_shape || null}, ${nail_length || null},
       ${design_description || null}, ${amount_charged ? Number(amount_charged) : null}, ${status || 'completed'}, ${notes || null})
    RETURNING id
  `
  return NextResponse.json({ id: (result as any[])[0].id }, { status: 201 })
}
