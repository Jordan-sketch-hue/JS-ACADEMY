import { sql } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default async function RetentionPage() {
  // Clients who haven't had an appointment in 60+ days
  const lapsed = await sql`
    SELECT c.*, MAX(ar.appointment_date) as last_appointment
    FROM klawd_clients c
    LEFT JOIN klawd_appointment_records ar ON ar.client_id = c.id AND ar.status = 'completed'
    GROUP BY c.id
    HAVING MAX(ar.appointment_date) < NOW() - INTERVAL '60 days' OR MAX(ar.appointment_date) IS NULL
    ORDER BY last_appointment ASC NULLS FIRST
    LIMIT 50
  ` as any[]

  // Revenue by month (last 6 months)
  const revenue = await sql`
    SELECT
      DATE_TRUNC('month', appointment_date) as month,
      COUNT(*) as count,
      SUM(amount_charged) as total
    FROM klawd_appointment_records
    WHERE status = 'completed'
      AND appointment_date >= NOW() - INTERVAL '6 months'
    GROUP BY 1
    ORDER BY 1 DESC
  ` as any[]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Retention</h1>
        <p className="text-xs" style={{ color: '#A77C70' }}>Client follow-up & revenue overview</p>
      </div>

      {/* Revenue */}
      <div className="mb-10">
        <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#A77C70', letterSpacing: '0.12em' }}>Revenue — Last 6 Months</p>
        <div className="grid grid-cols-3 gap-3">
          {revenue.map((r: any) => (
            <div key={r.month} className="p-5" style={{ backgroundColor: '#302522', border: '1px solid rgba(248,245,240,0.08)' }}>
              <p className="text-xs mb-2" style={{ color: '#A77C70' }}>
                {new Date(r.month).toLocaleDateString('en-JM', { month: 'long', year: 'numeric' })}
              </p>
              <p className="font-display text-2xl font-light" style={{ color: '#F8F5F0' }}>
                J${Number(r.total || 0).toLocaleString()}
              </p>
              <p className="text-xs mt-1" style={{ color: '#514844' }}>{r.count} appointments</p>
            </div>
          ))}
          {revenue.length === 0 && (
            <div className="col-span-3 p-6 text-xs text-center" style={{ color: '#514844' }}>No completed appointments yet.</div>
          )}
        </div>
      </div>

      {/* Lapsed clients */}
      <div>
        <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: '#A77C70', letterSpacing: '0.12em' }}>
          Due for Follow-Up ({lapsed.length})
        </p>
        <p className="text-xs mb-6" style={{ color: '#514844' }}>Clients with no completed appointment in 60+ days.</p>

        <div style={{ border: '1px solid rgba(248,245,240,0.08)' }}>
          {lapsed.length === 0 && (
            <div className="p-6 text-xs text-center" style={{ color: '#514844' }}>All clients are up to date.</div>
          )}
          {lapsed.map((client: any, i: number) => (
            <div
              key={client.id}
              className="flex items-center justify-between px-6 py-4"
              style={{ borderBottom: i < lapsed.length - 1 ? '1px solid rgba(248,245,240,0.06)' : 'none' }}
            >
              <div>
                <p className="text-sm font-medium" style={{ color: '#F8F5F0' }}>{client.full_name}</p>
                <p className="text-xs mt-0.5" style={{ color: '#514844' }}>
                  {client.instagram_handle ? `@${client.instagram_handle}` : client.phone || 'No contact'}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs" style={{ color: '#A77C70' }}>
                  {client.last_appointment
                    ? `Last: ${new Date(client.last_appointment).toLocaleDateString('en-JM', { month: 'short', day: 'numeric' })}`
                    : 'Never visited'
                  }
                </p>
                {client.preferred_service && (
                  <p className="text-xs mt-0.5" style={{ color: '#514844' }}>{client.preferred_service}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
