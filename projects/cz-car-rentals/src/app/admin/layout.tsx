import Link from 'next/link';
import { LayoutDashboard, Calendar, Car, Users, LogOut } from 'lucide-react';

const nav = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/bookings', label: 'Bookings', icon: Calendar },
  { href: '/admin/fleet', label: 'Fleet', icon: Car },
  { href: '/admin/customers', label: 'Customers', icon: Users },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-56 bg-[#0A0A0A] flex flex-col fixed inset-y-0">
        <div className="px-6 py-5 border-b border-white/10">
          <div className="text-white font-bold">C&amp;Z Admin</div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors text-sm">
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>
        <form action="/api/auth/logout" method="POST" className="px-3 pb-4">
          <button type="submit" className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors text-sm w-full">
            <LogOut size={16} /> Sign Out
          </button>
        </form>
      </aside>
      <main className="ml-56 flex-1 p-8">{children}</main>
    </div>
  );
}
