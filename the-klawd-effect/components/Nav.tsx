'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { BRAND, NAV_LINKS } from '@/lib/constants'

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{ backgroundColor: 'rgba(248,245,240,0.95)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(216,193,178,0.3)' }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link href="/" className="font-display text-lg font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.15em' }}>
          THE KLAWD EFFECT
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-xs font-medium tracking-widest uppercase transition-colors"
              style={{
                color: pathname === href ? 'var(--rose-bronze)' : 'var(--soft-charcoal)',
                letterSpacing: '0.12em',
              }}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/booking"
          className="hidden md:inline-flex items-center px-5 py-2 text-xs font-medium tracking-widest uppercase transition-all"
          style={{
            backgroundColor: 'var(--espresso)',
            color: 'var(--porcelain)',
            letterSpacing: '0.12em',
          }}
        >
          Book Now
        </Link>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ color: 'var(--espresso)' }}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{ backgroundColor: 'var(--porcelain)', borderColor: 'rgba(216,193,178,0.4)' }}
        >
          <nav className="flex flex-col px-6 py-4 gap-4">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-xs font-medium tracking-widest uppercase py-2"
                style={{
                  color: pathname === href ? 'var(--rose-bronze)' : 'var(--soft-charcoal)',
                  letterSpacing: '0.12em',
                }}
              >
                {label}
              </Link>
            ))}
            {/* Mobile sticky booking CTA */}
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="mt-2 flex items-center justify-center px-5 py-3 text-xs font-medium tracking-widest uppercase"
              style={{
                backgroundColor: 'var(--espresso)',
                color: 'var(--porcelain)',
                letterSpacing: '0.12em',
              }}
            >
              Book an Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
