import { Metadata } from 'next'
import BookingCTA from '@/components/BookingCTA'

export const metadata: Metadata = {
  title: 'About — The Klawd Effect',
  description: 'The Klawd Effect is a premium nail art studio in Montego Bay, Jamaica. We work exclusively with Gel-X, BIAB, and Polygel — no acrylics.',
}

const values = [
  {
    title: 'Precision over speed',
    body: 'Every set is worked at the pace it deserves. We do not rush appointments, and we do not apologise for taking the time to do it properly.',
  },
  {
    title: 'No acrylics',
    body: 'We work exclusively with Gel-X, BIAB, and Polygel. These systems are kinder to the natural nail and produce a finish that acrylics cannot match.',
  },
  {
    title: 'Your nails, your direction',
    body: 'Bring inspiration. Have an idea. Trust us to execute. We work collaboratively — the design conversation starts at consultation, not after.',
  },
  {
    title: 'Clean studio, clean products',
    body: 'All tools are sanitised between clients. We use professional-grade products from trusted suppliers. No shortcuts on safety.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-24 md:py-36" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--muted-blush)', letterSpacing: '0.15em' }}>
            The Studio
          </p>
          <h1
            className="font-display font-light"
            style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)', color: 'var(--porcelain)', lineHeight: '0.95', maxWidth: '20ch' }}
          >
            Nail art done with intention.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-24" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>About</p>
              <div className="space-y-5 text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>
                <p>
                  The Klawd Effect is a nail art studio based in Montego Bay, Jamaica. We were built around one idea: that nail art is wearable art, and it deserves the same level of care as any other creative discipline.
                </p>
                <p>
                  We specialise exclusively in three systems — Gel-X, BIAB, and Polygel. Each was chosen for the quality of finish it delivers and the integrity it maintains with the natural nail. Acrylics are not on our menu, and they never will be.
                </p>
                <p>
                  Every client leaves with a set that reflects their aesthetic — whether that is clean and minimal, maximalist and elaborate, or somewhere in the middle. We do not have a house style. We adapt to yours.
                </p>
              </div>
            </div>

            <div className="space-y-1">
              <div className="aspect-[4/5] w-full" style={{ backgroundColor: 'var(--soft-nude)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <p className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>[Studio photo — to be added]</p>
              </div>
              <p className="text-xs text-right" style={{ color: 'var(--rose-bronze)' }}>Montego Bay, Jamaica</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-12" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>
            How We Work
          </p>
          <div className="grid md:grid-cols-2 gap-px" style={{ backgroundColor: 'rgba(216,193,178,0.4)' }}>
            {values.map((v, i) => (
              <div key={i} className="p-10" style={{ backgroundColor: i % 2 === 0 ? 'var(--porcelain)' : 'var(--warm-ivory)' }}>
                <p className="font-display text-2xl font-light mb-4" style={{ color: 'var(--espresso)' }}>{v.title}</p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="py-24" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Location</p>
              <div className="space-y-2 text-sm" style={{ color: 'var(--soft-charcoal)' }}>
                <p className="font-medium" style={{ color: 'var(--espresso)' }}>The Klawd Effect</p>
                <p>[Address — to confirm with client]</p>
                <p>Montego Bay, Jamaica</p>
              </div>
              <div className="mt-8">
                <p className="text-xs font-medium mb-3" style={{ color: 'var(--espresso)' }}>Hours</p>
                <div className="space-y-1 text-sm" style={{ color: 'var(--soft-charcoal)' }}>
                  <p>[Hours — to confirm with client]</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Follow the Work</p>
              <p className="text-sm mb-4" style={{ color: 'var(--soft-charcoal)' }}>
                Our latest sets are on Instagram. Follow along for new designs, availability updates, and behind-the-scenes studio content.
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
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-display font-light mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--porcelain)' }}>
            Ready to book?
          </h2>
          <BookingCTA size="lg" />
        </div>
      </section>
    </>
  )
}
