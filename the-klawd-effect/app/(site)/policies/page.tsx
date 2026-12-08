import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Policies & Prep Guide',
  description: 'Appointment policy, cancellation terms, and nail preparation guide for The Klawd Effect, Montego Bay.',
}

export default function PoliciesPage() {
  return (
    <>
      <section className="py-20" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Policies & Prep</p>
          <h1 className="font-display font-light" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--espresso)', lineHeight: '1.1' }}>
            What You Need to Know
          </h1>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl space-y-16">

            {/* Appointment Policy */}
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Appointment Policy</p>
              <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>
                <p>All appointments are confirmed at time of booking via Acuity Scheduling. A confirmation email is sent automatically — check your spam folder if it does not arrive within a few minutes.</p>
                <p>Please arrive on time. Late arrivals may result in a shortened service or rescheduled appointment to avoid affecting other clients.</p>
                <p>If you are more than 15 minutes late without prior notice, your appointment may be cancelled and a cancellation fee may apply.</p>
              </div>
            </div>

            {/* Cancellation */}
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Cancellation & Rescheduling</p>
              <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>
                <p>We ask for at least <strong style={{ color: 'var(--espresso)' }}>24 hours' notice</strong> for cancellations or rescheduling. This allows us to offer your slot to another client.</p>
                <p>Cancellations made within 24 hours of the appointment, or no-shows, may incur a fee of [to confirm with client].</p>
                <p>To cancel or reschedule, use the link in your confirmation email or contact us directly via Instagram DM.</p>
              </div>
            </div>

            {/* Prep guide */}
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Nail Prep Guide</p>
              <div className="space-y-6">
                {[
                  { title: 'Arrive with clean nails', body: 'Remove all old polish, gel, or extensions before your appointment. If you need removal, let us know when booking — this is a separate service.' },
                  { title: 'Do not cut or file your nails', body: 'We shape your nails as part of the service. Arrive with your natural length and let us do the prep.' },
                  { title: 'Skip the oils and lotion', body: 'On the day of your appointment, avoid applying cuticle oil, lotion, or any product to your nails and hands. Product residue affects adhesion.' },
                  { title: 'Disclose allergies', body: 'If you have known allergies to nail products, gel, or any chemical used in nail services, please tell us at the time of booking and when you arrive.' },
                  { title: 'Bring your inspiration', body: 'If you have a design in mind, save photos before you arrive — Instagram screenshots, Pinterest pins, or anything that communicates your vision.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <span style={{ color: 'var(--rose-bronze)', marginTop: '1px', flexShrink: 0 }}>—</span>
                    <div>
                      <p className="text-sm font-medium mb-1" style={{ color: 'var(--espresso)' }}>{item.title}</p>
                      <p className="text-sm" style={{ color: 'var(--soft-charcoal)' }}>{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* After care */}
            <div>
              <p className="text-xs font-medium tracking-widest uppercase mb-6" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Aftercare</p>
              <div className="space-y-4 text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>
                <p>Apply cuticle oil daily to maintain flexibility and nourish the skin around the nail. This extends the life of your set and keeps your natural nails healthy underneath.</p>
                <p>Avoid exposing nails to harsh chemicals without protective gloves — bleach, acetone-based products, and industrial cleaners can break down gel systems prematurely.</p>
                <p>If a nail lifts or breaks before your scheduled fill, contact us. Do not attempt DIY repairs — improperly fixed nails can cause damage.</p>
              </div>
            </div>

            <div className="pt-4" style={{ borderTop: '1px solid rgba(216,193,178,0.4)' }}>
              <Link href="/booking" className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>
                Ready to book? →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
