'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { BookingRecord } from '@/lib/booking'

const STATUS_OPTIONS = ['pending', 'confirmed', 'cancelled', 'completed', 'no_show'] as const
type Status = typeof STATUS_OPTIONS[number]

const STATUS_COLOR: Record<Status, string> = {
  pending:   '#A77C70',
  confirmed: '#228B22',
  cancelled: '#C00',
  completed: '#302522',
  no_show:   '#514844',
}

export default function BookingDetail({ booking: initial }: { booking: BookingRecord }) {
  const router = useRouter()
  const [booking, setBooking] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [depositInput, setDepositInput] = useState(String(initial.deposit_paid / 100))
  const [notes, setNotes] = useState(initial.staff_notes ?? '')
  const [msg, setMsg] = useState('')

  async function update(patch: Partial<BookingRecord>) {
    setSaving(true)
    setMsg('')
    try {
      const res = await fetch(`/api/admin/bookings/${booking.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setBooking(data)
      setMsg('Saved')
    } catch (e: unknown) {
      setMsg(e instanceof Error ? e.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex gap-4 py-3 border-b" style={{ borderColor: 'rgba(248,245,240,0.08)' }}>
      <div className="w-36 text-xs font-medium flex-shrink-0" style={{ color: '#A77C70', letterSpacing: '0.08em' }}>{label}</div>
      <div className="text-xs flex-1" style={{ color: '#D8C1B2' }}>{value || '—'}</div>
    </div>
  )

  return (
    <div className="p-8 max-w-3xl">
      <div className="flex gap-3 items-center mb-2">
        <button onClick={() => router.back()} className="text-xs transition-opacity hover:opacity-70" style={{ color: '#A77C70' }}>← Back</button>
      </div>
      <div className="flex justify-between items-start mb-8">
        <div>
          <p className="text-xs font-mono mb-1" style={{ color: '#514844' }}>{booking.booking_ref}</p>
          <h1 className="font-display text-3xl font-light" style={{ color: '#F8F5F0' }}>{booking.full_name}</h1>
        </div>
        <span className="text-xs px-3 py-1" style={{ backgroundColor: `${STATUS_COLOR[booking.status as Status]}22`, color: STATUS_COLOR[booking.status as Status] }}>
          {booking.status}
        </span>
      </div>

      {/* Client info */}
      <section className="mb-8">
        <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#514844', letterSpacing: '0.12em' }}>Client</p>
        <Row label="Name" value={booking.full_name} />
        <Row label="Email" value={booking.email} />
        <Row label="Phone" value={booking.phone} />
        <Row label="Instagram" value={booking.instagram_handle} />
      </section>

      {/* Appointment */}
      <section className="mb-8">
        <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#514844', letterSpacing: '0.12em' }}>Appointment</p>
        <Row label="Service" value={<span className="uppercase tracking-wider">{booking.service_slug}</span>} />
        <Row label="Date" value={booking.appointment_date} />
        <Row label="Time" value={booking.appointment_time?.slice(0, 5)} />
        <Row label="Shape" value={booking.nail_shape} />
        <Row label="Length" value={booking.nail_length} />
        <Row label="Design notes" value={booking.design_notes} />
      </section>

      {/* Actions */}
      <section className="mb-8">
        <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#514844', letterSpacing: '0.12em' }}>Manage</p>

        {/* Status */}
        <div className="mb-4">
          <label className="block text-xs mb-2" style={{ color: '#A77C70', letterSpacing: '0.08em' }}>Status</label>
          <div className="flex gap-2 flex-wrap">
            {STATUS_OPTIONS.map(s => (
              <button
                key={s}
                disabled={saving || booking.status === s}
                onClick={() => update({ status: s })}
                className="text-xs px-4 py-2 border transition-all"
                style={{
                  borderColor: booking.status === s ? STATUS_COLOR[s] : 'rgba(248,245,240,0.1)',
                  color: booking.status === s ? STATUS_COLOR[s] : '#514844',
                  opacity: saving ? 0.5 : 1,
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Deposit */}
        <div className="mb-4 flex gap-3 items-end">
          <div>
            <label className="block text-xs mb-2" style={{ color: '#A77C70', letterSpacing: '0.08em' }}>
              Deposit paid (JMD) — required: {(booking.deposit_required / 100).toLocaleString()}
            </label>
            <input
              type="number"
              value={depositInput}
              onChange={e => setDepositInput(e.target.value)}
              className="px-3 py-2 text-xs border outline-none w-40"
              style={{ borderColor: 'rgba(248,245,240,0.15)', backgroundColor: 'rgba(248,245,240,0.05)', color: '#F8F5F0' }}
            />
          </div>
          <button
            disabled={saving}
            onClick={() => update({ deposit_paid: Math.round(Number(depositInput) * 100) })}
            className="text-xs px-4 py-2 transition-opacity hover:opacity-70"
            style={{ backgroundColor: '#302522', color: '#D8C1B2' }}
          >
            Save deposit
          </button>
        </div>

        {/* Staff notes */}
        <div className="mb-4">
          <label className="block text-xs mb-2" style={{ color: '#A77C70', letterSpacing: '0.08em' }}>Staff notes</label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 text-xs border outline-none resize-none"
            style={{ borderColor: 'rgba(248,245,240,0.15)', backgroundColor: 'rgba(248,245,240,0.05)', color: '#F8F5F0' }}
          />
          <button
            disabled={saving}
            onClick={() => update({ staff_notes: notes })}
            className="mt-2 text-xs px-4 py-2 transition-opacity hover:opacity-70"
            style={{ backgroundColor: '#302522', color: '#D8C1B2' }}
          >
            Save notes
          </button>
        </div>

        {msg && <p className="text-xs mt-2" style={{ color: msg === 'Saved' ? '#228B22' : '#C00' }}>{msg}</p>}
      </section>
    </div>
  )
}
