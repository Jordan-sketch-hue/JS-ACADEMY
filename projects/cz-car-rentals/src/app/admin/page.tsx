import { getDb } from '@/lib/db';

async function getStats() {
  try {
    const sql = getDb();
    const [counts] = await sql`
      SELECT
        COUNT(*) FILTER (WHERE status = 'pending') AS pending,
        COUNT(*) FILTER (WHERE status = 'confirmed') AS confirmed,
        COUNT(*) FILTER (WHERE status = 'active') AS active,
        COUNT(*) FILTER (WHERE DATE(pickup_date) = CURRENT_DATE) AS today_pickups,
        COUNT(*) FILTER (WHERE DATE(return_date) = CURRENT_DATE) AS today_returns,
        COALESCE(SUM(total_amount) FILTER (WHERE status IN ('confirmed','active','completed')), 0) AS total_revenue
      FROM bookings
    `;
    const [fleet] = await sql`
      SELECT COUNT(*) FILTER (WHERE is_available = true) AS available,
             COUNT(*) AS total FROM vehicles WHERE is_published = true
    `;
    return { ...counts, ...fleet };
  } catch {
    return { pending: 0, confirmed: 0, active: 0, today_pickups: 0, today_returns: 0, total_revenue: 0, available: 0, total: 0 };
  }
}

async function getRecentBookings() {
  try {
    const sql = getDb();
    return await sql`
      SELECT b.id, b.reference, b.status, b.pickup_date, b.return_date, b.total_amount,
             c.first_name, c.last_name, v.name AS vehicle_name
      FROM bookings b
      JOIN customers c ON c.id = b.customer_id
      JOIN vehicles v ON v.id = b.vehicle_id
      ORDER BY b.created_at DESC LIMIT 8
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

export default async function AdminDashboard() {
  const [stats, bookings] = await Promise.all([getStats(), getRecentBookings()]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Pending', value: stats.pending, color: 'text-yellow-600' },
          { label: 'Confirmed', value: stats.confirmed, color: 'text-green-600' },
          { label: 'Active', value: stats.active, color: 'text-blue-600' },
          { label: 'Revenue (JMD)', value: `${Number(stats.total_revenue).toLocaleString()}`, color: 'text-[#C9A84C]' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="text-sm text-gray-500 mb-1">{s.label}</div>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 font-semibold">Recent Bookings</div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Ref', 'Customer', 'Vehicle', 'Pickup', 'Return', 'Total', 'Status'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {bookings.map((b: any) => (
              <tr key={b.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-mono text-xs">{b.reference}</td>
                <td className="px-4 py-3">{b.first_name} {b.last_name}</td>
                <td className="px-4 py-3">{b.vehicle_name}</td>
                <td className="px-4 py-3">{new Date(b.pickup_date).toLocaleDateString()}</td>
                <td className="px-4 py-3">{new Date(b.return_date).toLocaleDateString()}</td>
                <td className="px-4 py-3">JMD {Number(b.total_amount).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${statusColor[b.status] ?? 'bg-gray-100 text-gray-500'}`}>
                    {b.status}
                  </span>
                </td>
              </tr>
            ))}
            {bookings.length === 0 && (
              <tr><td colSpan={7} className="px-4 py-8 text-center text-gray-400">No bookings yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
