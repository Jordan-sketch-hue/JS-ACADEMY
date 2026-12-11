import { getDb } from '@/lib/db';

async function getFleet() {
  try {
    const sql = getDb();
    return await sql`
      SELECT id, slug, name, make, model, year, category, passengers, transmission,
             daily_rate, is_available, is_published
      FROM vehicles ORDER BY name ASC
    `;
  } catch { return []; }
}

export default async function FleetAdminPage() {
  const vehicles = await getFleet();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Fleet</h1>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {['Vehicle', 'Year', 'Category', 'Passengers', 'Transmission', 'Rate/Day', 'Available', 'Published'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {vehicles.map((v: any) => (
              <tr key={v.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{v.name}</td>
                <td className="px-4 py-3 text-gray-500">{v.year}</td>
                <td className="px-4 py-3 capitalize">{v.category}</td>
                <td className="px-4 py-3">{v.passengers}</td>
                <td className="px-4 py-3">{v.transmission}</td>
                <td className="px-4 py-3 font-medium">JMD {Number(v.daily_rate).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <span className={`inline-block w-2 h-2 rounded-full ${v.is_available ? 'bg-green-500' : 'bg-gray-300'}`} />
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-block w-2 h-2 rounded-full ${v.is_published ? 'bg-green-500' : 'bg-gray-300'}`} />
                </td>
              </tr>
            ))}
            {vehicles.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-400">No vehicles added yet</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
