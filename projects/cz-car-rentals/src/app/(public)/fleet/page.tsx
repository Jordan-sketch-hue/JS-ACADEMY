import Link from 'next/link';
import { Users, Zap, Fuel } from 'lucide-react';
import { getDb } from '@/lib/db';

async function getVehicles() {
  try {
    const sql = getDb();
    return await sql`
      SELECT id, slug, name, make, model, year, category, passengers, transmission, fuel_type,
             luggage_capacity, daily_rate, description, features
      FROM vehicles
      WHERE is_published = true
      ORDER BY daily_rate ASC
    `;
  } catch {
    return [];
  }
}

const categories = ['All', 'Sedan', 'SUV', 'Minivan', 'Truck', 'Luxury'];

export default async function FleetPage() {
  const vehicles = await getVehicles();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Our Fleet</h1>
        <p className="text-gray-500 text-lg">Choose from our well-maintained range of vehicles.</p>
      </div>

      {vehicles.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-lg">Fleet coming soon. <a href="https://wa.me/18764309094" className="text-[#C9A84C] underline">WhatsApp us</a> for availability.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((v: any) => (
            <div key={v.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
              <div className="bg-gray-100 h-52 flex items-center justify-center text-gray-400 text-sm">
                Vehicle Photo
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="font-bold text-lg leading-tight">{v.name}</h2>
                    <p className="text-sm text-gray-500">{v.year} {v.make} {v.model}</p>
                  </div>
                  <span className="text-xs bg-[#C9A84C]/10 text-[#C9A84C] font-semibold px-2 py-1 rounded-full capitalize shrink-0">
                    {v.category}
                  </span>
                </div>
                <div className="flex gap-4 text-sm text-gray-500 my-3">
                  <span className="flex items-center gap-1"><Users size={14} /> {v.passengers}</span>
                  <span className="flex items-center gap-1"><Zap size={14} /> {v.transmission}</span>
                  <span className="flex items-center gap-1"><Fuel size={14} /> {v.fuel_type}</span>
                </div>
                {v.description && <p className="text-sm text-gray-600 mb-3 line-clamp-2">{v.description}</p>}
                <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="font-bold text-xl">JMD {Number(v.daily_rate).toLocaleString()}</span>
                    <span className="text-sm text-gray-400">/day</span>
                  </div>
                  <Link href={`/book?vehicle=${v.slug}`} className="bg-[#C9A84C] text-black text-sm font-semibold px-5 py-2 rounded-lg hover:bg-[#b8963e] transition-colors">
                    Book This
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
