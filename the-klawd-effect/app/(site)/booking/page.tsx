import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Book Your Appointment',
  description: 'Book your Gel-X, BIAB, or Polygel nail appointment at The Klawd Effect, Montego Bay. Online booking via Acuity Scheduling.',
}

const checklist = [
  { item: 'Arrive with clean, unpolished nails', note: 'No oils, lotion, or base coat — it affects adhesion.' },
  { item: 'Do not cut or file your nails beforehand', note: 'We shape your nails as part of the service.' },
  { item: 'Bring inspo photos if you have them', note: 'Screenshots from Instagram or Pinterest work perfectly.' },
  { item: 'Note any allergies to nail products', note: 'Disclose at booking or when you arrive.' },
  { item: 'Plan for the full appointment duration', note: 'Rushing affects quality. We will not rush your set.' },
]

export default function BookingPage() {
  const acuityUrl = process.env.NEXT_PUBLIC_ACUITY_URL || 'https://app.acuityscheduling.com/schedule.php?owner=theklawdeffect'

  return (
    <>
      {/* Header */}
      <section className="py-24" style={{ backgroundColor: 'var(--espresso)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--muted-blush)', letterSpacing: '0.15em' }}>
            Schedule Your Visit
          </p>
          <h1
            className="font-display font-light mb-4"
            style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', color: 'var(--porcelain)', lineHeight: '0.95' }}
          >
            Book Now
          </h1>
          <p className="max-w-lg text-sm leading-relaxed" style={{ color: 'var(--soft-nude)' }}>
            All appointments are booked online. Select your service, choose a time, and we'll see you at the studio.
          </p>
        </div>
      </section>

      {/* Pre-booking checklist */}
      <section className="py-20" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase mb-8" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>
              Before You Book
            </p>
            <div className="space-y-6">
              {checklist.map((c, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div
                    className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-0.5"
                    style={{ border: '1px solid var(--rose-bronze)', borderRadius: '50%' }}
                  >
                    <span className="text-xs" style={{ color: 'var(--rose-bronze)' }}>{i + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1" style={{ color: 'var(--espresso)' }}>{c.item}</p>
                    <p className="text-xs" style={{ color: 'var(--soft-charcoal)' }}>{c.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking embed / link */}
      <section className="py-20" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-8" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>
            Select Your Appointment
          </p>
          {/* Acuity Scheduling embed */}
          <iframe
            src={acuityUrl}
            title="Schedule Appointment"
            width="100%"
            height="800"
            style={{ border: 'none', backgroundColor: 'var(--warm-ivory)' }}
            className="w-full"
          />
          <p className="mt-4 text-xs text-center" style={{ color: 'var(--soft-charcoal)' }}>
            Having trouble? <Link href={acuityUrl} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: 'var(--rose-bronze)' }}>Open booking in a new tab →</Link>
          </p>
        </div>
      </section>

      {/* Not sure section */}
      <section className="py-16" style={{ backgroundColor: 'var(--warm-ivory)', borderTop: '1px solid rgba(216,193,178,0.4)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-sm mb-2" style={{ color: 'var(--espresso)' }}>Not sure which service to book?</p>
          <Link href="/services" className="text-xs font-medium tracking-widest uppercase" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.12em' }}>
            Compare services →
          </Link>
        </div>
      </section>
    </>
  )
}
