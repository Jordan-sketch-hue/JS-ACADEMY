import { sql } from '@/lib/db'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AppointmentsPage() {
  const appointments = await sql`
    SELECT ar.*, c.full_name, c.instagram_handle
    FROM klawd_appointment_records ar
    LEFT JOIN klawd_clients c ON ar.client_id = c.id
    ORDER BY ar.appointment_date DESC
    LIMIT 100
  ` as any[]

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Appointments</h1>
          <p className="text-xs" style={{ color: '#A77C70' }}>{appointments.length} records</p>
        </div>
        <Link
          href="/admin/appointments/new"
          className="px-4 py-2 text-xs font-medium tracking-widest uppercase"
          style={{ backgroundColor: '#A77C70', color: '#F8F5F0', letterSpacing: '0.1em' }}
        >
          Log Appointment
        </Link>
      </div>

      <div style={{ border: '1px solid rgba(248,245,240,0.08)' }}>
        <div
          className="grid grid-cols-5 px-6 py-3 text-xs font-medium tracking-widest uppercase"
          style={{ color: '#A77C70', letterSpacing: '0.1em', borderBottom: '1px solid rgba(248,245,240,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' }}
        >
          <span>Client</span>
          <span>Date</span>
          <span>Service</span>
          <span>Amount</span>
          <span>Status</span>
        </div>

        {appointments.length === 0 && (
          <div className="p-8 text-center text-xs" style={{ color: '#514844' }}>No appointments logged yet.</div>
        )}

        {appointments.map((appt: any, i: number) => (
          <Link
            key={appt.id}
            href={`/admin/appointments/${appt.id}`}
            className="grid grid-cols-5 px-6 py-4 hover:bg-white/5 transition-colors"
            style={{ borderBottom: i < appointments.length - 1 ? '1px solid rgba(248,245,240,0.06)' : 'none' }}
          >
            <div>
              <p className="text-sm font-medium" style={{ color: '#F8F5F0' }}>{appt.full_name || 'Unknown'}</p>
              {appt.instagram_handle && <p className="text-xs" style={{ color: '#514844' }}>@{appt.instagram_handle}</p>}
            </div>
            <p className="text-sm" style={{ color: '#D8C1B2' }}>
              {new Date(appt.appointment_date).toLocaleDateString('en-JM', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
            <div>
              <p className="text-sm" style={{ color: '#D8C1B2' }}>{appt.service_type}</p>
              {appt.nail_shape && <p className="text-xs" style={{ color: '#514844' }}>{appt.nail_shape}</p>}
            </div>
            <p className="text-sm" style={{ color: '#F8F5F0' }}>
              {appt.amount_charged ? `$${Number(appt.amount_charged).toLocaleString()}` : '—'}
            </p>
            <span
              className="text-xs px-2 py-1 self-start"
              style={{
                backgroundColor: appt.status === 'completed' ? 'rgba(167,124,112,0.2)' : appt.status === 'cancelled' ? 'rgba(255,100,100,0.1)' : 'rgba(248,245,240,0.08)',
                color: appt.status === 'completed' ? '#A77C70' : appt.status === 'cancelled' ? '#ff9090' : '#D8C1B2',
              }}
            >
              {appt.status}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
