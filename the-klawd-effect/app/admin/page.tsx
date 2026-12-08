import { sql } from '@/lib/db'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

async function getStats() {
  const [clients, appointments, portfolio] = await Promise.all([
    sql`SELECT COUNT(*) as count FROM klawd_clients`,
    sql`SELECT COUNT(*) as count FROM klawd_appointment_records WHERE appointment_date >= NOW() - INTERVAL '30 days'`,
    sql`SELECT COUNT(*) as count FROM klawd_portfolio_items WHERE published = true`,
  ])
  return {
    clients: Number((clients as any[])[0]?.count ?? 0),
    recentAppointments: Number((appointments as any[])[0]?.count ?? 0),
    portfolioItems: Number((portfolio as any[])[0]?.count ?? 0),
  }
}

async function getRecentAppointments() {
  return sql`
    SELECT ar.*, c.full_name, c.phone, c.instagram_handle
    FROM klawd_appointment_records ar
    LEFT JOIN klawd_clients c ON ar.client_id = c.id
    ORDER BY ar.appointment_date DESC
    LIMIT 5
  ` as Promise<any[]>
}

export default async function AdminDashboard() {
  const [stats, recent] = await Promise.all([getStats(), getRecentAppointments()])

  const statCards = [
    { label: 'Total Clients', value: stats.clients, href: '/admin/clients' },
    { label: 'Appts (30 days)', value: stats.recentAppointments, href: '/admin/appointments' },
    { label: 'Portfolio Items', value: stats.portfolioItems, href: '/admin/portfolio' },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Dashboard</h1>
        <p className="text-xs" style={{ color: '#A77C70' }}>The Klawd Effect — Studio Overview</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {statCards.map(s => (
          <Link
            key={s.href}
            href={s.href}
            className="p-6 block"
            style={{ backgroundColor: '#302522', border: '1px solid rgba(248,245,240,0.08)' }}
          >
            <p className="text-3xl font-display font-light mb-1" style={{ color: '#F8F5F0' }}>{s.value}</p>
            <p className="text-xs" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Recent appointments */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <p className="text-xs font-medium tracking-widest uppercase" style={{ color: '#A77C70', letterSpacing: '0.12em' }}>Recent Appointments</p>
          <Link href="/admin/appointments" className="text-xs" style={{ color: '#D8C1B2' }}>View all →</Link>
        </div>
        <div style={{ border: '1px solid rgba(248,245,240,0.08)' }}>
          {recent.length === 0 && (
            <div className="p-6 text-center text-xs" style={{ color: '#514844' }}>No appointments yet</div>
          )}
          {recent.map((appt: any, i: number) => (
            <div
              key={appt.id}
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: i < recent.length - 1 ? '1px solid rgba(248,245,240,0.06)' : 'none' }}
            >
              <div>
                <p className="text-sm font-medium" style={{ color: '#F8F5F0' }}>{appt.full_name || 'Unknown client'}</p>
                <p className="text-xs mt-0.5" style={{ color: '#A77C70' }}>
                  {appt.service_type} · {new Date(appt.appointment_date).toLocaleDateString('en-JM', { month: 'short', day: 'numeric' })}
                </p>
              </div>
              <div className="text-right">
                <span
                  className="text-xs px-2 py-1"
                  style={{
                    backgroundColor: appt.status === 'completed' ? 'rgba(167,124,112,0.2)' : 'rgba(248,245,240,0.08)',
                    color: appt.status === 'completed' ? '#A77C70' : '#D8C1B2',
                  }}
                >
                  {appt.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-8 flex gap-3">
        <Link
          href="/admin/clients/new"
          className="px-4 py-2 text-xs font-medium tracking-widest uppercase"
          style={{ backgroundColor: '#A77C70', color: '#F8F5F0', letterSpacing: '0.1em' }}
        >
          Add Client
        </Link>
        <Link
          href="/admin/appointments/new"
          className="px-4 py-2 text-xs font-medium tracking-widest uppercase"
          style={{ border: '1px solid rgba(248,245,240,0.2)', color: '#F8F5F0', letterSpacing: '0.1em' }}
        >
          Log Appointment
        </Link>
        <Link
          href="/admin/portfolio/new"
          className="px-4 py-2 text-xs font-medium tracking-widest uppercase"
          style={{ border: '1px solid rgba(248,245,240,0.2)', color: '#F8F5F0', letterSpacing: '0.1em' }}
        >
          Upload to Portfolio
        </Link>
      </div>
    </div>
  )
}
