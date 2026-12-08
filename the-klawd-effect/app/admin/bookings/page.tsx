import { sql } from '@/lib/db'
import Link from 'next/link'
import type { BookingRecord } from '@/lib/booking'

export const dynamic = 'force-dynamic'

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
  pending:   { bg: 'rgba(201,157,157,0.15)', color: '#A77C70' },
  confirmed: { bg: 'rgba(34,139,34,0.1)',    color: '#228B22' },
  cancelled: { bg: 'rgba(200,0,0,0.08)',     color: '#C00'    },
  completed: { bg: 'rgba(48,37,34,0.08)',    color: '#302522' },
  no_show:   { bg: 'rgba(100,100,100,0.1)',  color: '#514844' },
}

export default async function BookingsAdminPage() {
  const bookings = await sql`
    SELECT * FROM klawd_bookings
    ORDER BY appointment_date DESC, appointment_time DESC
    LIMIT 100
  ` as unknown as BookingRecord[]

  const pending = bookings.filter(b => b.status === 'pending').length
  const upcoming = bookings.filter(b => b.status === 'confirmed' && b.appointment_date >= new Date().toISOString().slice(0, 10)).length

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Bookings</h1>
          <p className="text-xs" style={{ color: '#A77C70' }}>
            {pending} pending confirmation · {upcoming} upcoming confirmed
          </p>
        </div>
        <Link href="/admin/bookings/hours" className="text-xs px-4 py-2 border transition-opacity hover:opacity-70"
          style={{ borderColor: 'rgba(248,245,240,0.15)', color: '#D8C1B2' }}>
          Manage Hours
        </Link>
      </div>

      {/* Pending confirmations banner */}
      {pending > 0 && (
        <div className="mb-6 p-4 border-l-2" style={{ backgroundColor: 'rgba(167,124,112,0.1)', borderColor: '#A77C70' }}>
          <p className="text-xs" style={{ color: '#D8C1B2' }}>
            {pending} booking{pending > 1 ? 's' : ''} waiting for confirmation. Review and confirm below.
          </p>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b" style={{ borderColor: 'rgba(248,245,240,0.08)' }}>
              {['Ref', 'Date', 'Time', 'Client', 'Service', 'Deposit', 'Status', ''].map(h => (
                <th key={h} className="text-left pb-3 pr-4 text-xs font-medium tracking-wider" style={{ color: '#A77C70', letterSpacing: '0.08em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => {
              const st = STATUS_STYLE[b.status] ?? STATUS_STYLE.pending
              const depositPct = b.deposit_required > 0 ? Math.round(b.deposit_paid / b.deposit_required * 100) : null
              return (
                <tr key={b.id} className="border-b transition-opacity hover:opacity-80" style={{ borderColor: 'rgba(248,245,240,0.05)' }}>
                  <td className="py-3 pr-4 font-mono text-xs" style={{ color: '#D8C1B2' }}>{b.booking_ref}</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: '#F8F5F0' }}>{b.appointment_date}</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: '#D8C1B2' }}>{b.appointment_time?.slice(0,5)}</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: '#F8F5F0' }}>
                    <div>{b.full_name}</div>
                    <div style={{ color: '#514844' }}>{b.email}</div>
                  </td>
                  <td className="py-3 pr-4 text-xs uppercase tracking-wider" style={{ color: '#D8C1B2', letterSpacing: '0.06em' }}>{b.service_slug}</td>
                  <td className="py-3 pr-4 text-xs" style={{ color: depositPct === null ? '#514844' : depositPct >= 100 ? '#228B22' : '#A77C70' }}>
                    {depositPct === null ? '—' : `${depositPct}%`}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="text-xs px-2 py-1" style={{ backgroundColor: st.bg, color: st.color }}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <Link href={`/admin/bookings/${b.id}`} className="text-xs transition-opacity hover:opacity-70" style={{ color: '#A77C70' }}>
                      View →
                    </Link>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {bookings.length === 0 && (
          <p className="text-xs text-center py-12" style={{ color: '#514844' }}>No bookings yet.</p>
        )}
      </div>
    </div>
  )
}
