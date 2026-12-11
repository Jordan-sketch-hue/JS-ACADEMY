import { getDb } from '@/lib/db';

async function getCustomers() {
  try {
    const sql = getDb();
    return await sql`
      SELECT c.id, c.first_name, c.last_name, c.phone, c.email, c.created_at,
             COUNT(b.id) AS booking_count,
             MAX(b.created_at) AS last_booking
      FROM customers c
      LEFT JOIN bookings b ON b.customer_id = c.id
      GROUP BY c.id ORDER BY c.created_at DESC
    `;
  } catch { return []; }
}

export default async function CustomersPage() {
  const customers = await getCustomers();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Customers</h1>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Name', 'Phone', 'Email', 'Bookings', 'Last Booking', 'Customer Since'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {customers.map((c: any) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{c.first_name} {c.last_name}</td>
                <td className="px-4 py-3 text-gray-600">{c.phone}</td>
                <td className="px-4 py-3 text-gray-500">{c.email ?? '—'}</td>
                <td className="px-4 py-3">{c.booking_count}</td>
                <td className="px-4 py-3 text-gray-500">{c.last_booking ? new Date(c.last_booking).toLocaleDateString() : '—'}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{new Date(c.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-400">No customers yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
