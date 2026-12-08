import { Metadata } from 'next'
import Link from 'next/link'
import BookingCTA from '@/components/BookingCTA'
import { SERVICES } from '@/lib/constants'
import { sql } from '@/lib/db'
import type { Service, PortfolioItem } from '@/lib/types'

export const metadata: Metadata = {
  title: 'The Klawd Effect — Nail Art, With Intention.',
}

export const revalidate = 3600

async function getFeaturedPortfolio(): Promise<PortfolioItem[]> {
  try {
    const items = await sql`
      SELECT * FROM klawd_portfolio_items
      WHERE published = true AND featured = true
      ORDER BY display_order ASC
      LIMIT 8
    `
    return items as PortfolioItem[]
  } catch {
    return []
  }
}

export default async function HomePage() {
  const featured = await getFeaturedPortfolio()

  return (
    <>
      {/* 1. Editorial Hero */}
      <section
        className="relative min-h-screen flex items-end pb-20"
        style={{ backgroundColor: 'var(--espresso)' }}
      >
        {/* Background overlay — replace with Wan 3.0 video when available */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom right, #302522 0%, #514844 50%, #A77C70 100%)',
            opacity: 0.9,
          }}
        />
        {/* Texture overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23F8F5F0\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            opacity: 0.4,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <p
              className="text-xs font-medium tracking-widest uppercase mb-6"
              style={{ color: 'var(--muted-blush)', letterSpacing: '0.2em' }}
            >
              Montego Bay, Jamaica
            </p>
            <h1
              className="font-display font-light leading-none mb-6"
              style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', color: 'var(--porcelain)', lineHeight: '0.95' }}
            >
              THE KLAWD
              <br />
              <em style={{ color: 'var(--muted-blush)' }}>EFFECT</em>
            </h1>
            <p
              className="font-display italic text-xl mb-10"
              style={{ color: 'var(--soft-nude)' }}
            >
              Nail Art, With Intention.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/the-nail-edit"
                className="inline-flex items-center justify-center px-8 py-4 text-xs font-medium tracking-widest uppercase border transition-all"
                style={{
                  borderColor: 'var(--soft-nude)',
                  color: 'var(--porcelain)',
                  letterSpacing: '0.12em',
                }}
              >
                Explore The Nail Edit
              </Link>
              <BookingCTA size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Intro */}
      <section className="py-24" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              {/* Photo placeholder — replace with real portrait */}
              <div
                className="aspect-[4/5] w-full"
                style={{ backgroundColor: 'var(--soft-nude)', position: 'relative', overflow: 'hidden' }}
              >
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ color: 'var(--rose-bronze)' }}
                >
                  <p className="text-xs tracking-widest uppercase text-center px-8" style={{ letterSpacing: '0.12em' }}>
                    [Artist portrait — awaiting client image]
                  </p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>
                The Studio
              </p>
              <h2
                className="font-display font-light mb-6"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--espresso)', lineHeight: '1.1' }}
              >
                Art applied to
                <br />
                <em>your nails.</em>
              </h2>
              <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--soft-charcoal)' }}>
                The Klawd Effect is a premium nail art studio in the heart of Montego Bay. Every set is a considered composition — deliberate colour, precise structure, and an experience designed around you.
              </p>
              <p className="text-sm leading-relaxed mb-10" style={{ color: 'var(--soft-charcoal)' }}>
                We work exclusively with Gel-X, BIAB, and Polygel — three systems chosen for their quality, longevity, and the range of looks they make possible.
              </p>
              <div className="flex gap-8">
                {SERVICES.map(s => (
                  <div key={s.slug}>
                    <p className="font-display font-medium text-base" style={{ color: 'var(--espresso)' }}>{s.name}</p>
                    <p className="text-xs mt-1" style={{ color: 'var(--rose-bronze)' }}>{s.tagline}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Service panels */}
      <section className="py-24" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>What We Do</p>
            <h2 className="font-display font-light" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--espresso)' }}>
              Three systems. <em>Endless possibilities.</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SERVICES.map((service, i) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group block p-8 transition-all hover:shadow-sm"
                style={{ backgroundColor: i === 1 ? 'var(--espresso)' : 'var(--warm-ivory)', border: '1px solid rgba(216,193,178,0.4)' }}
              >
                <p
                  className="font-display font-light mb-2"
                  style={{ fontSize: '2.5rem', color: i === 1 ? 'var(--porcelain)' : 'var(--espresso)' }}
                >
                  {service.name}
                </p>
                <p
                  className="text-xs tracking-wider italic mb-6"
                  style={{ color: i === 1 ? 'var(--muted-blush)' : 'var(--rose-bronze)' }}
                >
                  {service.tagline}
                </p>
                <div className="h-px mb-6" style={{ backgroundColor: i === 1 ? 'rgba(248,245,240,0.2)' : 'rgba(216,193,178,0.5)' }} />
                <p
                  className="text-xs font-medium tracking-widest uppercase"
                  style={{ color: i === 1 ? 'var(--soft-nude)' : 'var(--soft-charcoal)', letterSpacing: '0.12em' }}
                >
                  Explore →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nail Edit preview */}
      <section className="py-24" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Portfolio</p>
              <h2 className="font-display font-light" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--espresso)' }}>
                The Nail Edit
              </h2>
            </div>
            <Link
              href="/the-nail-edit"
              className="text-xs font-medium tracking-widest uppercase hidden md:block"
              style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}
            >
              View All →
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {featured.map((item, i) => (
                <div
                  key={item.id}
                  className={`aspect-[3/4] overflow-hidden ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                  style={{ backgroundColor: 'var(--soft-nude)' }}
                >
                  <img
                    src={item.image_url}
                    alt={item.alt_text ?? item.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-3"
            >
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`aspect-[3/4] ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
                  style={{ backgroundColor: i % 2 === 0 ? 'var(--soft-nude)' : 'var(--muted-blush)', opacity: 0.4 }}
                />
              ))}
            </div>
          )}

          <div className="mt-10 text-center md:hidden">
            <Link href="/the-nail-edit" className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* 5. 3-step experience */}
      <section className="py-24" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>How It Works</p>
            <h2 className="font-display font-light" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--espresso)' }}>
              Your service, <em>simplified.</em>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 max-w-4xl mx-auto">
            {[
              { step: '01', title: 'Book', body: 'Choose your service and secure your appointment through our booking system. Arrive with clean, polish-free nails.' },
              { step: '02', title: 'Consult', body: 'We review your nails, discuss your design preferences, and select the right system for your natural nail health.' },
              { step: '03', title: 'Create', body: 'Your set is applied with precision and intention. Every step is deliberate — from shape to finish.' },
            ].map(({ step, title, body }) => (
              <div key={step} className="text-center md:text-left">
                <p className="font-display font-light text-5xl mb-4" style={{ color: 'var(--muted-blush)' }}>{step}</p>
                <div className="h-px mb-4 w-12" style={{ backgroundColor: 'var(--soft-nude)' }} />
                <h3 className="font-display font-medium text-xl mb-3" style={{ color: 'var(--espresso)' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Artist intro */}
      <section className="py-24" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-4xl">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>
                The Artist
              </p>
              <h2 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--espresso)' }}>
                Behind<br /><em>every set.</em>
              </h2>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--soft-charcoal)' }}>
                [Artist bio — awaiting client copy. Introduce the artist, their training, their approach to nail art, and what drives their work.]
              </p>
              <Link href="/about" className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
                Read More →
              </Link>
            </div>
            <div
              className="aspect-[4/5] w-full"
              style={{ backgroundColor: 'var(--soft-nude)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <p className="text-xs tracking-widest uppercase text-center px-8" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.12em' }}>
                [Artist portrait — awaiting client image]
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Policies summary */}
      <section className="py-20" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>
              Before You Book
            </p>
            <h2 className="font-display font-light mb-8" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: 'var(--espresso)' }}>
              A few things to know.
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: 'Arrive polish-free', body: 'Please arrive with clean, unpolished natural nails for best adhesion results.' },
                { title: 'Punctuality', body: 'Your appointment time is reserved for you. Late arrivals may result in a reduced service or rescheduling.' },
                { title: 'Cancellations', body: 'Please cancel at least 24 hours in advance. Repeated no-shows may require a deposit for future bookings.' },
                { title: 'Allergies', body: 'Please disclose any known allergies or sensitivities to nail products at time of booking.' },
              ].map(({ title, body }) => (
                <div key={title} className="p-6" style={{ backgroundColor: 'var(--warm-ivory)', borderLeft: '2px solid var(--rose-bronze)' }}>
                  <p className="font-display font-medium text-base mb-2" style={{ color: 'var(--espresso)' }}>{title}</p>
                  <p className="text-sm" style={{ color: 'var(--soft-charcoal)' }}>{body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/policies" className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
                Full Policies & Prep Guide →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Dark espresso booking CTA */}
      <section className="py-28" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--muted-blush)', letterSpacing: '0.2em' }}>
            Ready?
          </p>
          <h2
            className="font-display font-light mb-10"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--porcelain)', lineHeight: '1.1' }}
          >
            Your next set
            <br />
            <em style={{ color: 'var(--muted-blush)' }}>starts here.</em>
          </h2>
          <BookingCTA size="lg" />
        </div>
      </section>
    </>
  )
}
