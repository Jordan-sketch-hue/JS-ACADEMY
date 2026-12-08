import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { sql } from '@/lib/db'

export async function GET(req: NextRequest) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const list = req.nextUrl.searchParams.get('list')
  if (list) {
    const clients = await sql`SELECT id, full_name FROM klawd_clients ORDER BY full_name`
    return NextResponse.json(clients)
  }

  const clients = await sql`SELECT * FROM klawd_clients ORDER BY created_at DESC`
  return NextResponse.json(clients)
}

export async function POST(req: NextRequest) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { full_name, phone, email, instagram_handle, preferred_service, preferred_shape, preferred_length, notes } = body

  if (!full_name) return NextResponse.json({ error: 'full_name is required' }, { status: 400 })

  const result = await sql`
    INSERT INTO klawd_clients (full_name, phone, email, instagram_handle, preferred_service, preferred_shape, preferred_length, notes)
    VALUES (${full_name}, ${phone || null}, ${email || null}, ${instagram_handle || null},
            ${preferred_service || null}, ${preferred_shape || null}, ${preferred_length || null}, ${notes || null})
    RETURNING id
  `
  return NextResponse.json({ id: (result as any[])[0].id }, { status: 201 })
}
