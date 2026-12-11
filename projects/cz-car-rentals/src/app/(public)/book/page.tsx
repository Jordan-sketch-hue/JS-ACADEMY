import { getDb } from '@/lib/db';
import BookingForm from '@/components/booking/BookingForm';

async function getVehicles() {
  try {
    const sql = getDb();
    return await sql`
      SELECT id, slug, name, category, passengers, transmission, daily_rate
      FROM vehicles WHERE is_published = true AND is_available = true
      ORDER BY daily_rate ASC
    `;
  } catch {
    return [];
  }
}

async function getLocations() {
  try {
    const sql = getDb();
    return await sql`SELECT id, name FROM rental_locations WHERE is_active = true ORDER BY name`;
  } catch {
    return [];
  }
}

export default async function BookPage() {
  const [vehicles, locations] = await Promise.all([getVehicles(), getLocations()]);
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Book a Vehicle</h1>
        <p className="text-gray-500">Fill in your details and we&apos;ll hold your spot for 30 minutes.</p>
      </div>
      <BookingForm vehicles={vehicles as any} locations={locations as any} />
    </div>
  );
}
