import { getDb } from '@/lib/db';

async function getBookings() {
  try {
    const sql = getDb();
    return await sql`
      SELECT b.id, b.reference, b.status, b.pickup_date, b.return_date, b.total_amount,
             b.special_requests, b.created_at,
             c.first_name, c.last_name, c.phone, c.email,
             v.name AS vehicle_name
      FROM bookings b
      JOIN customers c ON c.id = b.customer_id
      JOIN vehicles v ON v.id = b.vehicle_id
      ORDER BY b.created_at DESC
    `;
  } catch { return []; }
}

const statusColor: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  confirmed: 'bg-green-100 text-green-700',
  active: 'bg-blue-100 text-blue-700',
  completed: 'bg-gray-100 text-gray-600',
  declined: 'bg-red-100 text-red-700',
  cancelled: 'bg-red-100 text-red-700',
  expired: 'bg-gray-100 text-gray-400',
};

export default async function BookingsPage() {
  const bookings = await getBookings();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Bookings</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Ref', 'Customer', 'Phone', 'Vehicle', 'Pickup', 'Return', 'Total', 'Status', 'Created'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bookings.map((b: any) => (
              <tr key={b.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-xs">{b.reference}</td>
                <td className="px-4 py-3">{b.first_name} {b.last_name}</td>
                <td className="px-4 py-3 text-gray-500">{b.phone}</td>
                <td className="px-4 py-3">{b.vehicle_name}</td>
                <td className="px-4 py-3">{new Date(b.pickup_date).toLocaleDateString()}</td>
                <td className="px-4 py-3">{new Date(b.return_date).toLocaleDateString()}</td>
                <td className="px-4 py-3 font-medium">JMD {Number(b.total_amount).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColor[b.status] ?? 'bg-gray-100 text-gray-500'}`}>
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs">{new Date(b.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr><td colSpan={9} className="px-4 py-8 text-center text-gray-400">No bookings yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
