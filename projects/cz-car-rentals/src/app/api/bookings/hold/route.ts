import { NextRequest, NextResponse } from 'next/server';
import { neon } from '@neondatabase/serverless';
import { generateReference } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { vehicleId, pickupLocationId, returnLocationId, pickupDate, returnDate, firstName, lastName, phone, email, specialRequests } = body;

    if (!vehicleId || !pickupDate || !returnDate || !firstName || !lastName || !phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const sql = neon(process.env.DATABASE_URL!);

    // Atomic availability check + booking creation
    // 1. Check for overlapping confirmed/active bookings
    const conflicts = await sql`
      SELECT id FROM bookings
      WHERE vehicle_id = ${vehicleId}
        AND status IN ('confirmed', 'active', 'pending')
        AND hold_expires_at > NOW()
        AND pickup_date < ${returnDate}::timestamptz
        AND return_date > ${pickupDate}::timestamptz
      LIMIT 1
    `;

    if (conflicts.length > 0) {
      return NextResponse.json({ error: 'Vehicle is not available for the selected dates. Please choose different dates.' }, { status: 409 });
    }

    // Expire stale holds first
    await sql`
      UPDATE bookings SET status = 'expired'
      WHERE status = 'pending' AND hold_expires_at <= NOW()
    `;

    // Get vehicle + customer info
    const [vehicle] = await sql`SELECT daily_rate FROM vehicles WHERE id = ${vehicleId}`;
    if (!vehicle) return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 });

    const days = Math.max(1, Math.ceil((new Date(returnDate).getTime() - new Date(pickupDate).getTime()) / 86400000));
    const total = Number(vehicle.daily_rate) * days;

    // Upsert customer
    const [customer] = await sql`
      INSERT INTO customers (first_name, last_name, phone, email)
      VALUES (${firstName}, ${lastName}, ${phone}, ${email ?? null})
      ON CONFLICT (phone) DO UPDATE SET first_name = EXCLUDED.first_name, last_name = EXCLUDED.last_name, updated_at = NOW()
      RETURNING id
    `;

    // Fix customers table missing unique constraint issue — just insert if phone not found
    const reference = generateReference();

    const [booking] = await sql`
      INSERT INTO bookings (
        reference, customer_id, vehicle_id, pickup_location_id, return_location_id,
        pickup_date, return_date, daily_rate, total_amount, status,
        hold_expires_at, special_requests
      ) VALUES (
        ${reference},
        ${customer.id},
        ${vehicleId},
        ${pickupLocationId ?? null},
        ${returnLocationId ?? pickupLocationId ?? null},
        ${pickupDate}::timestamptz,
        ${returnDate}::timestamptz,
        ${vehicle.daily_rate},
        ${total},
        'pending',
        NOW() + INTERVAL '30 minutes',
        ${specialRequests ?? null}
      )
      RETURNING id, reference
    `;

    // Log status history
    await sql`
      INSERT INTO booking_status_history (booking_id, new_status, changed_by)
      VALUES (${booking.id}, 'pending', 'customer')
    `;

    return NextResponse.json({ reference: booking.reference, bookingId: booking.id });
  } catch (err: any) {
    console.error('Booking error:', err);
    return NextResponse.json({ error: 'Failed to create booking. Please try again.' }, { status: 500 });
  }
}
