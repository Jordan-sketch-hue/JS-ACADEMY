export const metadata = { title: "Privacy Policy | Lucky Money Records" };

export default function PrivacyPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 760, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(40px, 6vw, 72px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 48 }}>PRIVACY POLICY</h1>
      <div style={{ color: "var(--silver)", fontSize: 15, lineHeight: 1.9 }}>
        <p style={{ marginBottom: 24 }}>Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
        <Section title="Information We Collect">
          We collect information you provide directly when booking studio sessions, licensing beats, subscribing to our newsletter, or contacting us. This includes your name, email address, phone number, and payment information processed securely by our payment provider.
        </Section>
        <Section title="How We Use Your Information">
          Your information is used to process bookings and licensing agreements, send transactional emails related to your requests, and improve our services. We do not sell your personal information to third parties.
        </Section>
        <Section title="Data Security">
          We implement industry-standard security measures to protect your personal information. All sensitive data is encrypted in transit and at rest.
        </Section>
        <Section title="Contact">
          For privacy-related inquiries, contact us through our contact page or email us directly.
        </Section>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
