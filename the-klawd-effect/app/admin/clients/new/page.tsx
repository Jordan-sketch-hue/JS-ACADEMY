'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function NewClientPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    full_name: '',
    phone: '',
    email: '',
    instagram_handle: '',
    preferred_service: '',
    preferred_shape: '',
    preferred_length: '',
    notes: '',
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/admin/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) router.push('/admin/clients')
    } finally {
      setSaving(false)
    }
  }

  const field = (label: string, key: keyof typeof form, type = 'text', options?: string[]) => (
    <div>
      <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>{label}</label>
      {options ? (
        <select
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          className="w-full px-4 py-3 text-sm"
          style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
        >
          <option value="">—</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : (
        <input
          type={type}
          value={form[key]}
          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
          className="w-full px-4 py-3 text-sm"
          style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
        />
      )}
    </div>
  )

  return (
    <div className="p-8 max-w-2xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/clients" className="text-xs" style={{ color: '#A77C70' }}>← Clients</Link>
        <h1 className="font-display text-3xl font-light" style={{ color: '#F8F5F0' }}>New Client</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {field('Full Name *', 'full_name')}
        {field('Phone', 'phone', 'tel')}
        {field('Email', 'email', 'email')}
        {field('Instagram Handle', 'instagram_handle')}
        {field('Preferred Service', 'preferred_service', 'text', ['Gel-X', 'BIAB', 'Polygel'])}
        {field('Preferred Shape', 'preferred_shape', 'text', ['Almond', 'Square', 'Coffin', 'Oval', 'Stiletto', 'Squoval', 'Ballerina', 'Natural'])}
        {field('Preferred Length', 'preferred_length', 'text', ['Short', 'Medium', 'Long', 'Extra Long'])}
        <div>
          <label className="block text-xs font-medium mb-2" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Notes</label>
          <textarea
            value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            rows={4}
            className="w-full px-4 py-3 text-sm resize-none"
            style={{ backgroundColor: '#302522', color: '#F8F5F0', border: '1px solid rgba(248,245,240,0.15)', outline: 'none' }}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={saving || !form.full_name}
            className="px-6 py-3 text-xs font-medium tracking-widest uppercase disabled:opacity-50"
            style={{ backgroundColor: '#A77C70', color: '#F8F5F0', letterSpacing: '0.1em' }}
          >
            {saving ? 'Saving…' : 'Save Client'}
          </button>
          <Link
            href="/admin/clients"
            className="px-6 py-3 text-xs font-medium tracking-widest uppercase"
            style={{ border: '1px solid rgba(248,245,240,0.2)', color: '#F8F5F0', letterSpacing: '0.1em' }}
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
