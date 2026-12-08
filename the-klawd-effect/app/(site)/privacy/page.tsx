import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for The Klawd Effect nail studio — how we collect, use, and protect your personal data.',
}

export default function PrivacyPage() {
  return (
    <>
      <section className="py-20" style={{ backgroundColor: 'var(--warm-ivory)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-medium tracking-widest uppercase mb-3" style={{ color: 'var(--rose-bronze)', letterSpacing: '0.15em' }}>Legal</p>
          <h1 className="font-display font-light" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--espresso)', lineHeight: '1.1' }}>
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs" style={{ color: 'var(--soft-charcoal)' }}>Last updated: December 2024</p>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: 'var(--porcelain)' }}>
        <div className="max-w-3xl mx-auto px-6 space-y-12 text-sm leading-relaxed" style={{ color: 'var(--soft-charcoal)' }}>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>1. Who We Are</p>
            <p>The Klawd Effect is a nail art studio based in Montego Bay, Jamaica. This privacy policy explains how we collect, use, and protect information you provide when using our website or booking our services.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>2. Information We Collect</p>
            <div className="space-y-3">
              <p><strong style={{ color: 'var(--espresso)' }}>Booking information:</strong> When you book an appointment through Acuity Scheduling, Acuity collects your name, email address, phone number, and appointment details. This data is processed by Acuity Scheduling under their own privacy policy. We receive confirmation of your booking and your contact details to manage your appointment.</p>
              <p><strong style={{ color: 'var(--espresso)' }}>Website analytics:</strong> We may collect anonymised data about how visitors use this website (pages visited, time spent) to improve the site. No personally identifiable information is collected through analytics.</p>
              <p><strong style={{ color: 'var(--espresso)' }}>Contact via Instagram:</strong> If you contact us via Instagram DM, your username and message content are visible to us through Instagram's platform. We do not store these messages outside of Instagram.</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>3. How We Use Your Information</p>
            <div className="space-y-2">
              {[
                'To confirm and manage your appointment',
                'To contact you about your booking (reminders, changes, follow-ups)',
                'To improve our services and website',
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span style={{ color: 'var(--rose-bronze)', flexShrink: 0 }}>—</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-4">We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>4. Third-Party Services</p>
            <p>Our booking system is provided by <strong style={{ color: 'var(--espresso)' }}>Acuity Scheduling</strong> (a Squarespace company). By booking an appointment, you are also subject to Acuity's privacy policy, available at acuityscheduling.com. Acuity operates separately from this website, and your data entered during booking is held by them.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>5. Data Retention</p>
            <p>We retain appointment records for a reasonable period to manage client relationships and comply with any applicable legal requirements. You may request deletion of your data at any time by contacting us via Instagram DM.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>6. Your Rights (Jamaica DPA 2020)</p>
            <p className="mb-3">Under Jamaica's Data Protection Act 2020, you have the right to:</p>
            <div className="space-y-2">
              {[
                'Access the personal information we hold about you',
                'Request correction of inaccurate data',
                'Request deletion of your data where it is no longer needed',
                'Object to processing in certain circumstances',
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span style={{ color: 'var(--rose-bronze)', flexShrink: 0 }}>—</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="mt-4">To exercise any of these rights, contact us via Instagram DM at @theklawdeffect.</p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-widest uppercase mb-4" style={{ color: 'var(--espresso)', letterSpacing: '0.12em' }}>7. Changes to This Policy</p>
            <p>We may update this policy from time to time. The date at the top of this page reflects the most recent update. Continued use of this website constitutes acceptance of the current policy.</p>
          </div>
        </div>
      </section>
    </>
  )
}
