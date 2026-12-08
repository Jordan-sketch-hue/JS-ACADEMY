import Link from 'next/link'
import { UserButton } from '@clerk/nextjs'

const NAV = [
  { label: 'Dashboard', href: '/admin' },
  { label: 'Appointments', href: '/admin/appointments' },
  { label: 'Clients', href: '/admin/clients' },
  { label: 'Portfolio', href: '/admin/portfolio' },
  { label: 'Design References', href: '/admin/references' },
  { label: 'Retention', href: '/admin/retention' },
  { label: 'Settings', href: '/admin/settings' },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#1a1210', color: '#F8F5F0' }}>
      {/* Sidebar */}
      <aside
        className="w-56 flex-shrink-0 flex flex-col"
        style={{ backgroundColor: '#302522', borderRight: '1px solid rgba(248,245,240,0.08)' }}
      >
        <div className="p-6" style={{ borderBottom: '1px solid rgba(248,245,240,0.08)' }}>
          <p className="font-display text-sm tracking-widest" style={{ letterSpacing: '0.15em' }}>THE KLAWD</p>
          <p className="text-xs mt-0.5" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>ADMIN</p>
        </div>

        <nav className="flex-1 py-4">
          {NAV.map(item => (
            <Link
              key={item.href}
              href={item.href}
              className="admin-nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4" style={{ borderTop: '1px solid rgba(248,245,240,0.08)' }}>
          <div className="flex items-center gap-3">
            <UserButton afterSignOutUrl="/admin/sign-in" />
            <span className="text-xs" style={{ color: '#D8C1B2' }}>Account</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}
