'use client'
import { useState, useEffect } from 'react'
import { SERVICES } from '@/lib/constants'

type Step = 'service' | 'date' | 'confirm' | 'done'

interface Slot { time: string; available: boolean }

function CalendarPicker({
  selectedDate,
  onSelect,
}: {
  selectedDate: string
  onSelect: (d: string) => void
}) {
  const today = new Date()
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())

  const firstDay = new Date(viewYear, viewMonth, 1).getDay()
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()

  function pad(n: number) { return n.toString().padStart(2, '0') }
  function dateStr(d: number) { return `${viewYear}-${pad(viewMonth + 1)}-${pad(d)}` }
  function isPast(d: number) {
    const dt = new Date(viewYear, viewMonth, d)
    dt.setHours(0, 0, 0, 0)
    const tod = new Date(); tod.setHours(0, 0, 0, 0)
    return dt < tod
  }

  const monthName = new Date(viewYear, viewMonth).toLocaleDateString('en', { month: 'long', year: 'numeric' })

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => { const d = new Date(viewYear, viewMonth - 1); setViewMonth(d.getMonth()); setViewYear(d.getFullYear()) }}
          className="text-sm px-3 py-1 transition-opacity hover:opacity-60"
          style={{ color: 'var(--rose-bronze)' }}
        >←</button>
        <span className="text-sm font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.1em' }}>
          {monthName}
        </span>
        <button
          onClick={() => { const d = new Date(viewYear, viewMonth + 1); setViewMonth(d.getMonth()); setViewYear(d.getFullYear()) }}
          className="text-sm px-3 py-1 transition-opacity hover:opacity-60"
          style={{ color: 'var(--rose-bronze)' }}
        >→</button>
      </div>
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => (
          <div key={d} className="text-center text-xs py-1" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.08em' }}>{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(d => {
          const ds = dateStr(d)
          const past = isPast(d)
          const selected = selectedDate === ds
          return (
            <button
              key={d}
              disabled={past}
              onClick={() => !past && onSelect(ds)}
              className="aspect-square flex items-center justify-center text-sm transition-all"
              style={{
                backgroundColor: selected ? 'var(--espresso)' : 'transparent',
                color: past ? 'var(--soft-nude)' : selected ? 'var(--porcelain)' : 'var(--espresso)',
                cursor: past ? 'not-allowed' : 'pointer',
                borderRadius: '2px',
              }}
            >
              {d}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function BookingClient() {
  const [step, setStep] = useState<Step>('service')
  const [serviceSlug, setServiceSlug] = useState('')
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [slots, setSlots] = useState<Slot[]>([])
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [form, setForm] = useState({
    full_name: '', email: '', phone: '', instagram_handle: '',
    nail_shape: '', nail_length: '', design_notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<{ booking_ref: string } | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!selectedDate) return
    setLoadingSlots(true)
    setSelectedTime('')
    fetch(`/api/booking/slots?date=${selectedDate}`)
      .then(r => r.json())
      .then(data => { setSlots(data.slots ?? []); setLoadingSlots(false) })
      .catch(() => setLoadingSlots(false))
  }, [selectedDate])

  async function handleSubmit() {
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_slug: serviceSlug, appointment_date: selectedDate, appointment_time: selectedTime, ...form }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Booking failed')
      setResult(data)
      setStep('done')
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const SHAPES = ['Round', 'Square', 'Squoval', 'Almond', 'Coffin', 'Stiletto', 'Oval']
  const LENGTHS = ['Short', 'Medium', 'Long', 'Extra Long']

  if (step === 'done' && result) {
    return (
      <div className="text-center py-16 max-w-md mx-auto">
        <p className="text-xs tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Booking Received</p>
        <h2 className="font-display text-3xl font-light mb-2" style={{ color: 'var(--espresso)' }}>You're on the books.</h2>
        <p className="text-sm mb-6" style={{ color: 'var(--soft-charcoal)' }}>
          Check your email for a confirmation. Your reference is:
        </p>
        <p className="font-display text-2xl tracking-widest" style={{ color: 'var(--espresso)' }}>{result.booking_ref}</p>
        <p className="text-xs mt-6" style={{ color: 'var(--soft-charcoal)' }}>
          We'll confirm within 24 hours. If you need to cancel, please give at least 24 hours notice.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex gap-4 mb-10">
        {(['service','date','confirm'] as const).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs" style={{
              backgroundColor: step === s ? 'var(--espresso)' : (
                (s === 'service' && (step === 'date' || step === 'confirm')) ||
                (s === 'date' && step === 'confirm') ? 'var(--rose-bronze)' : 'var(--warm-ivory)'
              ),
              color: step === s || (s === 'service' && (step === 'date' || step === 'confirm')) || (s === 'date' && step === 'confirm') ? 'white' : 'var(--soft-charcoal)',
            }}>{i + 1}</div>
            <span className="text-xs capitalize tracking-wider hidden sm:inline" style={{ color: step === s ? 'var(--espresso)' : 'var(--soft-charcoal)', letterSpacing: '0.08em' }}>{s}</span>
          </div>
        ))}
      </div>

      {/* Step 1: Service */}
      {step === 'service' && (
        <div>
          <h2 className="font-display text-2xl font-light mb-1" style={{ color: 'var(--espresso)' }}>Choose a service</h2>
          <p className="text-xs mb-8" style={{ color: 'var(--rose-bronze)' }}>Not sure? Visit our <a href="/services" className="underline">services page</a>.</p>
          <div className="space-y-3">
            {SERVICES.map(s => (
              <button
                key={s.slug}
                onClick={() => { setServiceSlug(s.slug); setStep('date') }}
                className="w-full text-left p-5 transition-all border"
                style={{
                  borderColor: serviceSlug === s.slug ? 'var(--espresso)' : 'rgba(216,193,178,0.5)',
                  backgroundColor: 'white',
                }}
              >
                <p className="text-sm font-medium" style={{ color: 'var(--espresso)' }}>{s.name}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--soft-charcoal)' }}>{s.tagline}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Date + time */}
      {step === 'date' && (
        <div>
          <h2 className="font-display text-2xl font-light mb-1" style={{ color: 'var(--espresso)' }}>Pick a date and time</h2>
          <p className="text-xs mb-8" style={{ color: 'var(--rose-bronze)' }}>Studio open Tue–Sat.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6" style={{ backgroundColor: 'var(--warm-ivory)' }}>
              <CalendarPicker selectedDate={selectedDate} onSelect={setSelectedDate} />
            </div>
            <div>
              {selectedDate && (
                <>
                  <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.1em' }}>
                    Available Times
                  </p>
                  {loadingSlots ? (
                    <p className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>Loading…</p>
                  ) : slots.filter(s => s.available).length === 0 ? (
                    <p className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>No availability on this date.</p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {slots.filter(s => s.available).map(slot => {
                        const [h, m] = slot.time.split(':').map(Number)
                        const ampm = h >= 12 ? 'PM' : 'AM'
                        const h12 = h % 12 || 12
                        const label = `${h12}:${m.toString().padStart(2,'0')} ${ampm}`
                        return (
                          <button
                            key={slot.time}
                            onClick={() => setSelectedTime(slot.time)}
                            className="py-2 px-3 text-xs transition-all border"
                            style={{
                              backgroundColor: selectedTime === slot.time ? 'var(--espresso)' : 'white',
                              color: selectedTime === slot.time ? 'var(--porcelain)' : 'var(--espresso)',
                              borderColor: selectedTime === slot.time ? 'var(--espresso)' : 'rgba(216,193,178,0.5)',
                            }}
                          >{label}</button>
                        )
                      })}
                    </div>
                  )}
                </>
              )}
              {!selectedDate && (
                <p className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>Select a date to see available times.</p>
              )}
            </div>
          </div>
          <div className="flex gap-3 mt-8">
            <button onClick={() => setStep('service')} className="text-xs px-5 py-3 border transition-opacity hover:opacity-70" style={{ borderColor: 'rgba(216,193,178,0.5)', color: 'var(--soft-charcoal)' }}>Back</button>
            {selectedDate && selectedTime && (
              <button onClick={() => setStep('confirm')} className="text-xs px-5 py-3 transition-opacity hover:opacity-80" style={{ backgroundColor: 'var(--espresso)', color: 'var(--porcelain)' }}>
                Continue
              </button>
            )}
          </div>
        </div>
      )}

      {/* Step 3: Confirm details */}
      {step === 'confirm' && (
        <div>
          <h2 className="font-display text-2xl font-light mb-1" style={{ color: 'var(--espresso)' }}>Your details</h2>
          <p className="text-xs mb-8" style={{ color: 'var(--rose-bronze)' }}>
            {serviceSlug.toUpperCase()} · {selectedDate} · {selectedTime}
          </p>
          <div className="space-y-4">
            {[
              { key: 'full_name', label: 'Full Name', required: true },
              { key: 'email', label: 'Email', required: true },
              { key: 'phone', label: 'Phone (optional)' },
              { key: 'instagram_handle', label: 'Instagram (optional)' },
            ].map(({ key, label, required }) => (
              <div key={key}>
                <label className="block text-xs mb-1 tracking-wider" style={{ color: 'var(--espresso)', letterSpacing: '0.08em' }}>
                  {label}{required && ' *'}
                </label>
                <input
                  type={key === 'email' ? 'email' : 'text'}
                  value={form[key as keyof typeof form]}
                  onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                  className="w-full px-4 py-3 text-sm border outline-none"
                  style={{ borderColor: 'rgba(216,193,178,0.5)', color: 'var(--espresso)', backgroundColor: 'white' }}
                />
              </div>
            ))}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-1 tracking-wider" style={{ color: 'var(--espresso)', letterSpacing: '0.08em' }}>Shape</label>
                <select value={form.nail_shape} onChange={e => setForm(f => ({ ...f, nail_shape: e.target.value }))}
                  className="w-full px-4 py-3 text-sm border outline-none appearance-none"
                  style={{ borderColor: 'rgba(216,193,178,0.5)', color: 'var(--espresso)', backgroundColor: 'white' }}>
                  <option value="">— select —</option>
                  {SHAPES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs mb-1 tracking-wider" style={{ color: 'var(--espresso)', letterSpacing: '0.08em' }}>Length</label>
                <select value={form.nail_length} onChange={e => setForm(f => ({ ...f, nail_length: e.target.value }))}
                  className="w-full px-4 py-3 text-sm border outline-none appearance-none"
                  style={{ borderColor: 'rgba(216,193,178,0.5)', color: 'var(--espresso)', backgroundColor: 'white' }}>
                  <option value="">— select —</option>
                  {LENGTHS.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs mb-1 tracking-wider" style={{ color: 'var(--espresso)', letterSpacing: '0.08em' }}>Design notes (optional)</label>
              <textarea
                value={form.design_notes}
                onChange={e => setForm(f => ({ ...f, design_notes: e.target.value }))}
                rows={3}
                className="w-full px-4 py-3 text-sm border outline-none resize-none"
                style={{ borderColor: 'rgba(216,193,178,0.5)', color: 'var(--espresso)', backgroundColor: 'white' }}
              />
            </div>
          </div>
          {error && <p className="text-xs mt-4" style={{ color: '#C00' }}>{error}</p>}
          <div className="flex gap-3 mt-8">
            <button onClick={() => setStep('date')} className="text-xs px-5 py-3 border transition-opacity hover:opacity-70" style={{ borderColor: 'rgba(216,193,178,0.5)', color: 'var(--soft-charcoal)' }}>Back</button>
            <button
              disabled={!form.full_name || !form.email || submitting}
              onClick={handleSubmit}
              className="text-xs px-6 py-3 transition-opacity"
              style={{
                backgroundColor: 'var(--espresso)',
                color: 'var(--porcelain)',
                opacity: (!form.full_name || !form.email || submitting) ? 0.5 : 1,
              }}
            >
              {submitting ? 'Requesting…' : 'Request Appointment'}
            </button>
          </div>
          <p className="text-xs mt-4" style={{ color: 'var(--soft-charcoal)' }}>
            We'll confirm your booking within 24 hours. No charge until confirmed.
          </p>
        </div>
      )}
    </div>
  )
}
