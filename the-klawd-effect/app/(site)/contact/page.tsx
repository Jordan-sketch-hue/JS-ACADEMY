import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact — The Klawd Effect',
  description: 'Get in touch with The Klawd Effect nail studio in Montego Bay, Jamaica.',
}

export default function ContactPage() {
  return (
    <>
      <section className="py-20" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--muted-blush)', letterSpacing: '0.15em' }}>Get in Touch</p>
          <h1 className="font-display font-light" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--porcelain)', lineHeight: '1.1' }}>
            Contact
          </h1>
        </div>
      </section>

      <section className="py-24" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-10">
              <div>
                <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Bookings</p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--soft-charcoal)' }}>
                  All appointments are booked online through Acuity Scheduling. This is the fastest way to secure your spot.
                </p>
                <Link href="/booking" className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
                  Book Online →
                </Link>
              </div>

              <div>
                <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Instagram</p>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--soft-charcoal)' }}>
                  For general enquiries, design questions, or to show us your inspiration, reach us via DM. We respond within 24 hours.
                </p>
                <a
                  href="https://instagram.com/theklawdeffect"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium tracking-widest uppercase"
                  style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}
                >
                  @theklawdeffect →
                </a>
              </div>

              <div>
                <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Location</p>
                <div className="text-sm space-y-1" style={{ color: 'var(--soft-charcoal)' }}>
                  <p>[Address — to confirm with client]</p>
                  <p>Montego Bay, Jamaica</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Quick Links</p>
              <div className="space-y-4">
                {[
                  { label: 'View services', href: '/services' },
                  { label: 'Browse the portfolio', href: '/the-nail-edit' },
                  { label: 'Read the policies & prep guide', href: '/policies' },
                ].map(link => (
                  <div key={link.href} style={{ borderBottom: '1px solid rgba(216,193,178,0.4)', paddingBottom: '1rem' }}>
                    <Link href={link.href} className="text-sm font-medium flex justify-between items-center" style={{ color: 'var(--espresso)' }}>
                      {link.label}
                      <span style={{ color: 'var(--rose-bronze)' }}>→</span>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
