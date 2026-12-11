import Link from 'next/link';
import { ArrowRight, Shield, Clock, MapPin, Phone } from 'lucide-react';
import { getDb } from '@/lib/db';

async function getFeaturedVehicles() {
  try {
    const sql = getDb();
    return await sql`
      SELECT id, slug, name, category, passengers, transmission, daily_rate, features
      FROM vehicles
      WHERE is_published = true AND is_available = true
      ORDER BY daily_rate ASC
      LIMIT 3
    `;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const vehicles = await getFeaturedVehicles();

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] bg-[#0A0A0A] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0A0A0A] to-[#1a1a1a]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-2xl">
            <p className="text-[#C9A84C] text-sm font-semibold uppercase tracking-widest mb-4">Montego Bay, Jamaica</p>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Get There.<br /><span className="text-[#C9A84C]">Your Way.</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 max-w-lg">
              Reliable vehicle rentals with convenient booking and personal service. Book in minutes, pick up and go.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/book" className="inline-flex items-center gap-2 bg-[#C9A84C] text-black font-bold px-8 py-4 rounded-xl hover:bg-[#b8963e] transition-colors text-lg">
                Book a Vehicle <ArrowRight size={20} />
              </Link>
              <Link href="/fleet" className="inline-flex items-center gap-2 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg">
                View Fleet
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="bg-white py-10 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: <Shield className="text-[#C9A84C]" size={24} />, label: 'Fully Insured' },
            { icon: <Clock className="text-[#C9A84C]" size={24} />, label: '24/7 Support' },
            { icon: <MapPin className="text-[#C9A84C]" size={24} />, label: 'MBJ Pickup' },
            { icon: <Phone className="text-[#C9A84C]" size={24} />, label: 'WhatsApp Booking' },
          ].map(item => (
            <div key={item.label} className="flex flex-col items-center gap-2">
              {item.icon}
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Fleet */}
      {vehicles.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold">Our Fleet</h2>
            <Link href="/fleet" className="text-[#C9A84C] font-semibold hover:underline flex items-center gap-1">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vehicles.map((v: any) => (
              <div key={v.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="bg-gray-100 h-48 flex items-center justify-center text-gray-400 text-sm">
                  Vehicle Photo
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-lg">{v.name}</h3>
                    <span className="text-xs bg-[#C9A84C]/10 text-[#C9A84C] font-semibold px-2 py-1 rounded-full capitalize">{v.category}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">{v.passengers} passengers · {v.transmission}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xl">JMD {Number(v.daily_rate).toLocaleString()}<span className="text-sm text-gray-400 font-normal">/day</span></span>
                    <Link href={`/book?vehicle=${v.slug}`} className="bg-[#C9A84C] text-black text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#b8963e] transition-colors">
                      Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-[#C9A84C] py-16 text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-black mb-4">Ready to hit the road?</h2>
          <p className="text-black/70 mb-8">Book online in minutes or WhatsApp us for a custom quote.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book" className="bg-black text-white font-bold px-8 py-4 rounded-xl hover:bg-gray-900 transition-colors">
              Book Now
            </Link>
            <a href="https://wa.me/18764309094" className="border-2 border-black text-black font-bold px-8 py-4 rounded-xl hover:bg-black/10 transition-colors">
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
