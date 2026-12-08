import { sql } from '@/lib/db'
import { notFound } from 'next/navigation'
import BookingDetail from './BookingDetail'
import type { BookingRecord } from '@/lib/booking'

export const dynamic = 'force-dynamic'

export default async function BookingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const rows = await sql`SELECT * FROM klawd_bookings WHERE id = ${id}` as unknown as BookingRecord[]
  if (!rows.length) notFound()
  return <BookingDetail booking={rows[0]} />
}
