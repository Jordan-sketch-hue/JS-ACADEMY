import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export async function GET() {
  try {
    const sql = getDb();
    const vehicles = await sql`
      SELECT id, slug, name, make, model, year, category, passengers, transmission,
             fuel_type, luggage_capacity, daily_rate, description, features, is_available
      FROM vehicles
      WHERE is_published = true
      ORDER BY daily_rate ASC
    `;
    return NextResponse.json(vehicles);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch fleet' }, { status: 500 });
  }
}
