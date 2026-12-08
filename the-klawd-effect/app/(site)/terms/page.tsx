import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for The Klawd Effect nail studio, Montego Bay, Jamaica.',
}

export default function TermsPage() {
  return (
    <>
      <section className="py-20" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Legal</p>
          <h1 className="font-display font-light" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--espresso)', lineHeight: '1.1' }}>
            Terms of Service
          </h1>
          <p className="mt-3 text-xs" style={{ color: 'var(--soft-charcoal)' }}>Last updated: December 2024</p>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-3xl mx-auto px-6 space-y-12 text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>1. Services</p>
            <p>The Klawd Effect provides nail art and nail extension services in Montego Bay, Jamaica. By booking an appointment, you agree to these terms. Services are provided exclusively at our studio location.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>2. Bookings & Payment</p>
            <p className="mb-3">All appointments are booked via our online booking system. Bookings are confirmed upon receipt of confirmation email. Payment terms and accepted methods will be communicated at the time of booking.</p>
            <p>Prices are subject to change. The price confirmed at time of booking applies to that appointment.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>3. Cancellation Policy</p>
            <p>Please see our <a href="/policies" className="underline" style={{ color: 'var(--rose-bronze)' }}>Policies & Prep Guide</a> for full cancellation terms. We require a minimum of 24 hours' notice for cancellations or rescheduling. Late cancellations and no-shows may incur a fee.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>4. Health & Safety</p>
            <p className="mb-3">Clients must disclose any known allergies to nail products, skin conditions affecting the hands, or medical conditions that may affect nail services. The Klawd Effect reserves the right to decline service if proceeding would be unsafe.</p>
            <p>Children under 16 must be accompanied by a parent or guardian. The studio is not responsible for children who are not receiving services.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>5. Results</p>
            <p>Nail longevity depends on individual factors including nail health, lifestyle, and aftercare compliance. The Klawd Effect does not guarantee specific wear times. We will address service failures (lifting within the first 48–72 hours due to application error) at no charge when reported promptly.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>6. Photography</p>
            <p>We may photograph finished nail sets for portfolio and marketing purposes. By receiving services, you consent to photography of your nails (not your face or identifying features). If you prefer not to be photographed, please let us know before your appointment begins.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>7. Governing Law</p>
            <p>These terms are governed by the laws of Jamaica. Any dispute arising from use of our services will be subject to the jurisdiction of Jamaican courts.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>8. Contact</p>
            <p>For questions about these terms, contact us via Instagram DM at <a href="https://instagram.com/theklawdeffect" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--rose-bronze)' }}>@theklawdeffect</a>.</p>
          </div>
        </div>
      </section>
    </>
  )
}
