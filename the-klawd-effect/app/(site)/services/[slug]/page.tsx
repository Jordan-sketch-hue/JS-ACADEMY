import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import BookingCTA from '@/components/BookingCTA'
import { sql } from '@/lib/db'
import type { Service } from '@/lib/types'

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return [{ slug: 'gel-x' }, { slug: 'biab' }, { slug: 'polygel' }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const services = await sql`SELECT name, tagline FROM klawd_services WHERE slug = ${slug}` as Service[]
  const s = services[0]
  if (!s) return {}
  return {
    title: `${s.name} Nails — ${s.tagline}`,
    description: `Book ${s.name} nails at The Klawd Effect, Montego Bay. ${s.tagline}`,
  }
}

export const revalidate = 3600

const serviceContent: Record<string, {
  intro: string
  details: string[]
  prep: string[]
  lengths: string[]
  shapes: string[]
}> = {
  'gel-x': {
    intro: 'Gel-X uses pre-made soft gel tips adhered to the natural nail with structured gel base — no drilling, no damage. The result is a lightweight, flexible extension that wears comfortably and looks impeccably natural.',
    details: [
      'Applied directly over the natural nail — no filing required',
      'Gel tips are customised to your nail shape and curvature',
      'Colour is built in layers with professional gel polish',
      'Fully soakable for safe removal',
      'Typical wear: 3–4 weeks',
    ],
    prep: [
      'Arrive with clean, unpolished nails',
      'Do not cut or file your nails before your appointment',
      'Avoid applying oils or lotion to your nails on the day',
      'Disclose any allergies to nail products when booking',
    ],
    lengths: ['Short', 'Medium', 'Long', 'Extra Long'],
    shapes: ['Almond', 'Square', 'Coffin', 'Oval', 'Stiletto', 'Squoval'],
  },
  'biab': {
    intro: 'BIAB (Builder In A Bottle) is a rubber-based builder gel applied directly to the natural nail. It creates a protective, structured overlay that strengthens while your natural nail grows — with zero damage.',
    details: [
      'Applied to the natural nail — no extensions',
      'Adds strength and structure without thickness',
      'Ideal for natural nail recovery and growth',
      'Available in clear or colour finishes',
      'Typical wear: 3–4 weeks',
    ],
    prep: [
      'Arrive with clean, unpolished nails',
      'If your nails are severely damaged, let us know when booking',
      'Avoid buffing or filing your nails before your appointment',
      'Disclose any allergies or sensitivities',
    ],
    lengths: ['Short', 'Medium (natural nail length)'],
    shapes: ['Natural', 'Almond', 'Square', 'Oval', 'Squoval'],
  },
  'polygel': {
    intro: 'Polygel is a hybrid extension formula — the sculpting precision of acrylic with the flexibility and finish of gel. It\'s applied by hand, shaped with a dual-liquid brush, and cured under LED for a custom, durable extension.',
    details: [
      'Hand-sculpted for a fully custom shape',
      'Lighter than acrylics — no harsh smell, no powder',
      'Available in natural tones or as a clear base for nail art',
      'Chip-resistant and durable for active lifestyles',
      'Typical wear: 3–5 weeks',
    ],
    prep: [
      'Arrive with clean, polish-free nails',
      'Short natural nails are fine — Polygel adds the length',
      'Disclose any known allergies when booking',
      'If you have had MMA acrylics, please let us know',
    ],
    lengths: ['Medium', 'Long', 'Extra Long'],
    shapes: ['Almond', 'Coffin', 'Stiletto', 'Ballerina', 'Square', 'Oval'],
  },
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params
  const services = await sql`SELECT * FROM klawd_services WHERE slug = ${slug} AND active = true` as Service[]
  const service = services[0]
  if (!service) notFound()

  const content = serviceContent[slug]
  if (!content) notFound()

  return (
    <>
      {/* Hero */}
      <section className="py-24" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/services" className="text-xs font-medium tracking-widest uppercase mb-8 inline-block" style={{ color: 'var(--muted-blush)', letterSpacing: '0.12em' }}>
            ← Services
          </Link>
          <h1
            className="font-display font-light mb-4"
            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', color: 'var(--porcelain)', lineHeight: '0.95' }}
          >
            {service.name}
          </h1>
          <p className="font-display italic text-xl" style={{ color: 'var(--muted-blush)' }}>
            {service.tagline}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-24" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>About This Service</p>
              <p className="text-sm leading-relaxed mb-10" style={{ color: 'var(--soft-charcoal)' }}>{content.intro}</p>

              <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>What to Expect</p>
              <ul className="space-y-3 mb-10">
                {content.details.map((d, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span style={{ color: 'var(--rose-bronze)', marginTop: '2px', flexShrink: 0 }}>—</span>
                    <span className="text-sm" style={{ color: 'var(--soft-charcoal)' }}>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="p-6" style={{ backgroundColor: 'var(--porcelain)', borderLeft: '2px solid var(--rose-bronze)' }}>
                <p className="text-xs font-medium mb-1" style={{ color: 'var(--espresso)' }}>Pricing & Duration</p>
                <p className="text-sm" style={{ color: 'var(--rose-bronze)' }}>[To confirm — contact us for current pricing]</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Available Options</p>

              <p className="text-xs font-medium mb-3" style={{ color: 'var(--espresso)' }}>Shapes</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {content.shapes.map(s => (
                  <span key={s} className="px-3 py-1 text-xs" style={{ border: '1px solid rgba(216,193,178,0.6)', color: 'var(--soft-charcoal)', backgroundColor: 'var(--porcelain)' }}>{s}</span>
                ))}
              </div>

              <p className="text-xs font-medium mb-3" style={{ color: 'var(--espresso)' }}>Lengths</p>
              <div className="flex flex-wrap gap-2 mb-12">
                {content.lengths.map(l => (
                  <span key={l} className="px-3 py-1 text-xs" style={{ border: '1px solid rgba(216,193,178,0.6)', color: 'var(--soft-charcoal)', backgroundColor: 'var(--porcelain)' }}>{l}</span>
                ))}
              </div>

              <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>How to Prepare</p>
              <ul className="space-y-3">
                {content.prep.map((p, i) => (
                  <li key={i} className="flex gap-3 items-start">
                    <span style={{ color: 'var(--rose-bronze)', marginTop: '2px', flexShrink: 0 }}>—</span>
                    <span className="text-sm" style={{ color: 'var(--soft-charcoal)' }}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--porcelain)' }}>
            Ready to book your {service.name} set?
          </h2>
          <BookingCTA size="lg" />
        </div>
      </section>
    </>
  )
}
