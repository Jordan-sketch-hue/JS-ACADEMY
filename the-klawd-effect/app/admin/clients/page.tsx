import { sql } from '@/lib/db'
import Link from 'next/link'
import type { Client } from '@/lib/types'

export const dynamic = 'force-dynamic'

export default async function ClientsPage() {
  const clients = await sql`
    SELECT c.*, COUNT(ar.id) as appointment_count
    FROM klawd_clients c
    LEFT JOIN klawd_appointment_records ar ON ar.client_id = c.id
    GROUP BY c.id
    ORDER BY c.created_at DESC
  ` as (Client & { appointment_count: number })[]

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Clients</h1>
          <p className="text-xs" style={{ color: '#A77C70' }}>{clients.length} total</p>
        </div>
        <Link
          href="/admin/clients/new"
          className="px-4 py-2 text-xs font-medium tracking-widest uppercase"
          style={{ backgroundColor: '#A77C70', color: '#F8F5F0', letterSpacing: '0.1em' }}
        >
          Add Client
        </Link>
      </div>

      <div style={{ border: '1px solid rgba(248,245,240,0.08)' }}>
        <div
          className="grid grid-cols-5 px-6 py-3 text-xs font-medium tracking-widest uppercase"
          style={{ color: '#A77C70', letterSpacing: '0.1em', borderBottom: '1px solid rgba(248,245,240,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' }}
        >
          <span>Name</span>
          <span>Contact</span>
          <span>Instagram</span>
          <span>Appts</span>
          <span>Service Pref.</span>
        </div>

        {clients.length === 0 && (
          <div className="p-8 text-center text-xs" style={{ color: '#514844' }}>No clients yet. Add your first client.</div>
        )}

        {clients.map((client, i) => (
          <Link
            key={client.id}
            href={`/admin/clients/${client.id}`}
            className="grid grid-cols-5 px-6 py-4 hover:bg-white/5 transition-colors"
            style={{ borderBottom: i < clients.length - 1 ? '1px solid rgba(248,245,240,0.06)' : 'none' }}
          >
            <div>
              <p className="text-sm font-medium" style={{ color: '#F8F5F0' }}>{client.full_name}</p>
              {client.notes && <p className="text-xs mt-0.5 truncate" style={{ color: '#514844', maxWidth: '14ch' }}>{client.notes}</p>}
            </div>
            <div className="text-xs" style={{ color: '#D8C1B2' }}>
              <p>{client.phone || '—'}</p>
              <p>{client.email || ''}</p>
            </div>
            <p className="text-xs" style={{ color: '#A77C70' }}>{client.instagram_handle ? `@${client.instagram_handle}` : '—'}</p>
            <p className="text-sm" style={{ color: '#F8F5F0' }}>{client.appointment_count}</p>
            <p className="text-xs" style={{ color: '#D8C1B2' }}>{client.preferred_service || '—'}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
