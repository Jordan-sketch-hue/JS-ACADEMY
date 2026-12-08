import { Metadata } from 'next'
import Link from 'next/link'
import BookingCTA from '@/components/BookingCTA'
import { SERVICES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Services — Gel-X, BIAB & Polygel',
  description: 'The Klawd Effect offers Gel-X, BIAB, and Polygel nail services in Montego Bay, Jamaica. No acrylics. Premium nail art only.',
}

const serviceDetails = {
  'gel-x': {
    what: 'Gel-X is a soft gel extension system that uses pre-shaped gel tips adhered directly to the natural nail with a gel base. The tips are lightweight, flexible, and completely customisable in shape and colour.',
    result: 'You\'ll leave with long-lasting colour and your chosen shape, with a natural flex that feels comfortable and wears beautifully for 3–4 weeks.',
    whoFor: 'Perfect for clients who want length and colour without the weight of traditional systems. Ideal if you have sensitive or thin natural nails.',
    lengths: ['Short', 'Medium', 'Long', 'Extra Long'],
    shapes: ['Almond', 'Square', 'Coffin', 'Oval', 'Stiletto', 'Squoval'],
  },
  'biab': {
    what: 'Builder In A Bottle (BIAB) is a rubber-based builder gel applied directly to the natural nail plate. It adds structure, strength, and protection while allowing the natural nail to grow underneath.',
    result: 'Stronger, protected natural nails with a gel-quality finish. BIAB supports nail growth and is ideal for clients working on nail health.',
    whoFor: 'Best suited to clients with weak, brittle, peeling, or damaged natural nails who want to strengthen and grow their nails while maintaining a polished look.',
    lengths: ['Short', 'Medium'],
    shapes: ['Natural', 'Almond', 'Square', 'Oval', 'Squoval'],
  },
  'polygel': {
    what: 'Polygel is a hybrid nail extension formula — lighter than traditional acrylics, more durable and rigid than soft gel. It\'s applied using a dual-liquid system to sculpt custom nail extensions with precision.',
    result: 'Perfectly sculpted, durable nail extensions with a flawless finish. Polygel offers more customisation in shape and thickness than other systems.',
    whoFor: 'Ideal for clients who want highly customised nail shapes, maximum durability, or dramatic length. Great for elaborate nail art designs.',
    lengths: ['Medium', 'Long', 'Extra Long'],
    shapes: ['Almond', 'Coffin', 'Stiletto', 'Ballerina', 'Square', 'Oval'],
  },
}

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="py-20" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>What We Offer</p>
          <h1 className="font-display font-light" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--espresso)', lineHeight: '1.1' }}>
            Services
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>
            We work exclusively with three systems — chosen for their quality, versatility, and the results they deliver. No acrylics.
          </p>
        </div>
      </section>

      {/* Service cards */}
      <section className="py-20" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {SERVICES.map((service, i) => {
            const detail = serviceDetails[service.slug as keyof typeof serviceDetails]
            return (
              <div
                key={service.slug}
                className="grid md:grid-cols-3 gap-0 overflow-hidden"
                style={{ border: '1px solid rgba(216,193,178,0.4)' }}
              >
                {/* Number + name */}
                <div
                  className="p-10 flex flex-col justify-between"
                  style={{ backgroundColor: i === 1 ? 'var(--espresso)' : 'var(--warm-ivory)' }}
                >
                  <p
                    className="font-display font-light"
                    style={{ fontSize: '5rem', color: i === 1 ? 'rgba(248,245,240,0.15)' : 'rgba(80,72,68,0.15)', lineHeight: 1 }}
                  >
                    0{i + 1}
                  </p>
                  <div>
                    <h2
                      className="font-display font-light mb-2"
                      style={{ fontSize: '2.5rem', color: i === 1 ? 'var(--porcelain)' : 'var(--espresso)' }}
                    >
                      {service.name}
                    </h2>
                    <p
                      className="text-xs tracking-wider italic mb-6"
                      style={{ color: i === 1 ? 'var(--muted-blush)' : 'var(--rose-bronze)' }}
                    >
                      {service.tagline}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-xs font-medium tracking-widest uppercase"
                      style={{ color: i === 1 ? 'var(--soft-nude)' : 'var(--espresso)', letterSpacing: '0.12em' }}
                    >
                      Full Details →
                    </Link>
                  </div>
                </div>

                {/* What it is */}
                <div className="p-10" style={{ backgroundColor: 'var(--porcelain)', borderLeft: '1px solid rgba(216,193,178,0.4)' }}>
                  <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.12em' }}>What it is</p>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--soft-charcoal)' }}>{detail.what}</p>
                  <p className="text-xs font-medium tracking-widest uppercase mb-2" style={{ color: 'var(--espresso)', letterSpacing: '0.1em' }}>Available shapes</p>
                  <div className="flex flex-wrap gap-2">
                    {detail.shapes.map(s => (
                      <span key={s} className="text-xs px-2 py-1" style={{ border: '1px solid rgba(216,193,178,0.6)', color: 'var(--soft-charcoal)' }}>{s}</span>
                    ))}
                  </div>
                </div>

                {/* Who it's for */}
                <div className="p-10" style={{ backgroundColor: 'var(--warm-ivory)', borderLeft: '1px solid rgba(216,193,178,0.4)' }}>
                  <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.12em' }}>Who it's for</p>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--soft-charcoal)' }}>{detail.whoFor}</p>
                  <p className="text-xs font-medium mb-2" style={{ color: 'var(--espresso)' }}>
                    Pricing & duration: <span style={{ color: 'var(--rose-bronze)' }}>[To confirm with client]</span>
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--porcelain)' }}>
            Not sure which system is right for you?
          </h2>
          <p className="text-sm mb-8" style={{ color: 'var(--soft-nude)' }}>
            Book a consultation and we&apos;ll help you decide.
          </p>
          <BookingCTA size="lg" />
        </div>
      </section>
    </>
  )
}
