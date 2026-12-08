import Link from 'next/link'
function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  )
}
import { BRAND } from '@/lib/constants'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="border-t"
      style={{ backgroundColor: 'var(--warm-ivory)', borderColor: 'rgba(216,193,178,0.4)' }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="font-display text-base font-medium tracking-widest uppercase mb-2" style={{ color: 'var(--espresso)', letterSpacing: '0.15em' }}>
              The Klawd Effect
            </p>
            <p className="text-xs tracking-wider italic mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.08em' }}>
              Nail Art, With Intention.
            </p>
            <p className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>
              Montego Bay, Jamaica
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
              Navigate
            </p>
            <ul className="space-y-2">
              {[
                { href: '/the-nail-edit', label: 'The Nail Edit' },
                { href: '/services', label: 'Services' },
                { href: '/about', label: 'About' },
                { href: '/booking', label: 'Book an Appointment' },
                { href: '/policies', label: 'Policies & Prep' },
                { href: '/contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-xs transition-colors hover:opacity-70" style={{ color: 'var(--soft-charcoal)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal + social */}
          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
              Legal
            </p>
            <ul className="space-y-2 mb-6">
              {[
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms of Use' },
                { href: '/policies#cancellation', label: 'Cancellation Policy' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-xs transition-colors hover:opacity-70" style={{ color: 'var(--soft-charcoal)' }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={BRAND.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs"
              style={{ color: 'var(--rose-bronze)' }}
            >
              <InstagramIcon size={14} />
              @theklawdeffect
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderColor: 'rgba(216,193,178,0.4)' }}>
          <p className="text-xs" style={{ color: '#666' }}>
            © {year} The Klawd Effect. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: '#666' }}>
            theklawdeffect.com
          </p>
        </div>
      </div>
    </footer>
  )
}
