'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewAppointmentPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [clients, setClients] = useState<{ id: string; full_name: string }[]>([])
  const [form, setForm] = useState({
    client_id: '',
    appointment_date: '',
    service_type: '',
    nail_shape: '',
    nail_length: '',
    design_description: '',
    amount_charged: '',
    status: 'completed',
    notes: '',
    rated: false,
    rating: '',
  })

  useEffect(() => {
    fetch('/api/admin/clients?list=true').then(r => r.json()).then(setClients)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/admin/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) router.push('/admin/appointments')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="p-8 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/appointments" className="text-xs" style={{ color: '#A77C70' }}>← Appointments</Link>
        <h1 className="font-display text-3xl font-light" style={{ color: '#F8F5F0' }}>Log Appointment</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Client */}
        <div>
          <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Client *</label>
          <select
            value={form.client_id}
            onChange={e => setForm(f => ({ ...f, client_id: e.target.value }))}
            className="w-full px-4 py-3 text-sm"
            style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
          >
            <option value="">Select client…</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.full_name}</option>)}
          </select>
          <Link href="/admin/clients/new" className="text-xs mt-1 inline-block" style={{ color: '#514844' }}>+ Add new client first</Link>
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Date *</label>
          <input
            type="datetime-local"
            value={form.appointment_date}
            onChange={e => setForm(f => ({ ...f, appointment_date: e.target.value }))}
            className="w-full px-4 py-3 text-sm"
            style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
          />
        </div>

        {/* Service */}
        <div>
          <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Service *</label>
          <select
            value={form.service_type}
            onChange={e => setForm(f => ({ ...f, service_type: e.target.value }))}
            className="w-full px-4 py-3 text-sm"
            style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
          >
            <option value="">Select…</option>
            {['Gel-X', 'BIAB', 'Polygel', 'Fill', 'Removal', 'Consultation'].map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        {/* Shape + Length */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Shape</label>
            <select
              value={form.nail_shape}
              onChange={e => setForm(f => ({ ...f, nail_shape: e.target.value }))}
              className="w-full px-4 py-3 text-sm"
              style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
            >
              <option value="">—</option>
              {['Almond', 'Square', 'Coffin', 'Oval', 'Stiletto', 'Squoval', 'Ballerina', 'Natural'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Length</label>
            <select
              value={form.nail_length}
              onChange={e => setForm(f => ({ ...f, nail_length: e.target.value }))}
              className="w-full px-4 py-3 text-sm"
              style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
            >
              <option value="">—</option>
              {['Short', 'Medium', 'Long', 'Extra Long'].map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
        </div>

        {/* Design */}
        <div>
          <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Design Description</label>
          <textarea
            value={form.design_description}
            onChange={e => setForm(f => ({ ...f, design_description: e.target.value }))}
            rows={3}
            className="w-full px-4 py-3 text-sm resize-none"
            style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
          />
        </div>

        {/* Amount + Status */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Amount Charged (JMD)</label>
            <input
              type="number"
              value={form.amount_charged}
              onChange={e => setForm(f => ({ ...f, amount_charged: e.target.value }))}
              className="w-full px-4 py-3 text-sm"
              style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Status</label>
            <select
              value={form.status}
              onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              className="w-full px-4 py-3 text-sm"
              style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
            >
              {['completed', 'booked', 'cancelled', 'no-show'].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Notes</label>
          <textarea
            value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            rows={3}
            className="w-full px-4 py-3 text-sm resize-none"
            style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={saving || !form.client_id || !form.appointment_date || !form.service_type}
            className="px-6 py-3 text-xs font-medium tracking-widest uppercase disabled:opacity-50"
            style={{ backgroundColor: '#A77C70', color: '#F8F5F0', letterSpacing: '0.1em' }}
          >
            {saving ? 'Saving…' : 'Save Appointment'}
          </button>
          <Link href="/admin/appointments" className="px-6 py-3 text-xs font-medium tracking-widest uppercase" style={{ border: '1px solid rgba(248,245,240,0.2)', color: '#F8F5F0', letterSpacing: '0.1em' }}>
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
