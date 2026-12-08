import BookingClient from './BookingClient'

export const metadata = {
  title: 'Book an Appointment — The Klawd Effect',
  description: 'Book your nail appointment with The Klawd Effect studio in Montego Bay, Jamaica.',
}

export default function BookingPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <div className="max-w-2xl mb-12">
        <p className="text-xs tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>
          Book an Appointment
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-light mb-4" style={{ color: 'var(--espresso)' }}>
          Let's get you on the books.
        </h1>
        <p className="text-sm" style={{ color: 'var(--soft-charcoal)', lineHeight: '1.8' }}>
          Choose your service, pick a time that works, and we'll confirm within 24 hours.
          Questions? DM us{' '}
          <a href="https://instagram.com/theklawdeffect" target="_blank" rel="noopener noreferrer"
            className="underline" style={{ color: 'var(--rose-bronze)' }}>
            @theklawdeffect
          </a>.
        </p>
      </div>
      <BookingClient />
    </main>
  )
}
