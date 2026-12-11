'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Calendar, User, Phone, ChevronRight, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { daysBetween, formatCurrency } from '@/lib/utils';

interface Vehicle { id: string; slug: string; name: string; category: string; passengers: number; transmission: string; daily_rate: number; }
interface Location { id: string; name: string; }

interface Props { vehicles: Vehicle[]; locations: Location[]; }

type Step = 'dates' | 'details' | 'confirm' | 'success';

export default function BookingForm({ vehicles, locations }: Props) {
  const params = useSearchParams();
  const [step, setStep] = useState<Step>('dates');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bookingRef, setBookingRef] = useState('');

  const [form, setForm] = useState({
    vehicleId: '',
    vehicleSlug: '',
    pickupLocationId: locations[0]?.id ?? '',
    returnLocationId: locations[0]?.id ?? '',
    pickupDate: '',
    returnDate: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    specialRequests: '',
  });

  useEffect(() => {
    const slug = params.get('vehicle');
    if (slug) {
      const v = vehicles.find(x => x.slug === slug);
      if (v) setForm(f => ({ ...f, vehicleId: v.id, vehicleSlug: v.slug }));
    }
  }, [params, vehicles]);

  const selectedVehicle = vehicles.find(v => v.id === form.vehicleId);
  const days = form.pickupDate && form.returnDate ? daysBetween(form.pickupDate, form.returnDate) : 0;
  const total = selectedVehicle ? days * Number(selectedVehicle.daily_rate) : 0;

  function set(key: string, value: string) {
    setForm(f => ({ ...f, [key]: value }));
  }

  async function submitBooking() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/bookings/hold', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Failed to create booking');
      setBookingRef(data.reference);
      setStep('success');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (step === 'success') {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
        <CheckCircle className="mx-auto text-green-500 mb-4" size={48} />
        <h2 className="text-2xl font-bold mb-2">Booking Received!</h2>
        <p className="text-gray-500 mb-4">Your reference number is:</p>
        <div className="bg-[#C9A84C]/10 text-[#C9A84C] text-3xl font-bold rounded-xl py-4 mb-6 tracking-widest">
          {bookingRef}
        </div>
        <p className="text-sm text-gray-500 mb-4">We&apos;ll confirm your booking via WhatsApp or phone shortly. Your spot is held for 30 minutes.</p>
        <a href={`https://wa.me/18764309094?text=Hi! My booking ref is ${bookingRef}`} className="inline-block bg-green-500 text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-600 transition-colors">
          Confirm on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      {/* Steps */}
      <div className="flex border-b border-gray-100">
        {(['dates', 'details', 'confirm'] as Step[]).map((s, i) => (
          <div key={s} className={`flex-1 py-3 text-center text-xs font-semibold capitalize transition-colors ${step === s ? 'bg-[#C9A84C]/10 text-[#C9A84C]' : 'text-gray-400'}`}>
            {i + 1}. {s}
          </div>
        ))}
      </div>

      <div className="p-6">
        {error && (
          <div className="flex items-center gap-2 bg-red-50 text-red-600 rounded-xl p-3 mb-4 text-sm">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        {step === 'dates' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Vehicle</label>
              <select value={form.vehicleId} onChange={e => set('vehicleId', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40">
                <option value="">Select a vehicle</option>
                {vehicles.map(v => (
                  <option key={v.id} value={v.id}>{v.name} — JMD {Number(v.daily_rate).toLocaleString()}/day</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">Pickup Date</label>
                <input type="date" value={form.pickupDate} min={new Date().toISOString().split('T')[0]}
                  onChange={e => set('pickupDate', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Return Date</label>
                <input type="date" value={form.returnDate} min={form.pickupDate || new Date().toISOString().split('T')[0]}
                  onChange={e => set('returnDate', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40" />
              </div>
            </div>
            {locations.length > 0 && (
              <div>
                <label className="block text-sm font-semibold mb-1">Pickup Location</label>
                <select value={form.pickupLocationId} onChange={e => set('pickupLocationId', e.target.value)} className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40">
                  {locations.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                </select>
              </div>
            )}
            {selectedVehicle && days > 0 && (
              <div className="bg-[#C9A84C]/10 rounded-xl p-4 text-sm">
                <div className="flex justify-between font-semibold">
                  <span>{days} day{days > 1 ? 's' : ''} × JMD {Number(selectedVehicle.daily_rate).toLocaleString()}</span>
                  <span className="text-[#C9A84C]">JMD {total.toLocaleString()}</span>
                </div>
              </div>
            )}
            <button
              disabled={!form.vehicleId || !form.pickupDate || !form.returnDate}
              onClick={() => setStep('details')}
              className="w-full bg-[#C9A84C] text-black font-bold py-3 rounded-xl hover:bg-[#b8963e] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Continue <ChevronRight size={18} />
            </button>
          </div>
        )}

        {step === 'details' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">First Name</label>
                <input value={form.firstName} onChange={e => set('firstName', e.target.value)} placeholder="John"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Last Name</label>
                <input value={form.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Brown"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Phone Number *</label>
              <input value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+1 (876) 000-0000" type="tel"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Email (optional)</label>
              <input value={form.email} onChange={e => set('email', e.target.value)} placeholder="john@email.com" type="email"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Special Requests (optional)</label>
              <textarea value={form.specialRequests} onChange={e => set('specialRequests', e.target.value)} rows={3}
                placeholder="e.g. Airport pickup, baby seat, etc."
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A84C]/40 resize-none" />
            </div>
            <div className="flex gap-3">
              <button onClick={() => setStep('dates')} className="flex-1 border border-gray-200 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                Back
              </button>
              <button
                disabled={!form.firstName || !form.lastName || !form.phone}
                onClick={() => setStep('confirm')}
                className="flex-1 bg-[#C9A84C] text-black font-bold py-3 rounded-xl hover:bg-[#b8963e] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Review <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 'confirm' && selectedVehicle && (
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Confirm Your Booking</h3>
            <div className="space-y-2 text-sm bg-gray-50 rounded-xl p-4">
              <div className="flex justify-between"><span className="text-gray-500">Vehicle</span><span className="font-semibold">{selectedVehicle.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Pickup</span><span>{form.pickupDate}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Return</span><span>{form.returnDate}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Days</span><span>{days}</span></div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-gray-200 mt-2">
                <span>Total</span><span className="text-[#C9A84C]">JMD {total.toLocaleString()}</span>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              <p><span className="font-semibold">Name:</span> {form.firstName} {form.lastName}</p>
              <p><span className="font-semibold">Phone:</span> {form.phone}</p>
            </div>
            <p className="text-xs text-gray-400">By submitting, you agree that your spot is held for 30 minutes pending confirmation. Payment is arranged at pickup.</p>
            <div className="flex gap-3">
              <button onClick={() => setStep('details')} className="flex-1 border border-gray-200 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                Back
              </button>
              <button onClick={submitBooking} disabled={loading}
                className="flex-1 bg-[#C9A84C] text-black font-bold py-3 rounded-xl hover:bg-[#b8963e] transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : null}
                Confirm Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
