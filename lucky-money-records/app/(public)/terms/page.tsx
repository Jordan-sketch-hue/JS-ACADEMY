export const metadata = { title: "Terms & Conditions | Lucky Money Records" };

export default function TermsPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 760, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(40px, 6vw, 72px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 48 }}>TERMS & CONDITIONS</h1>
      <div style={{ color: "var(--silver)", fontSize: 15, lineHeight: 1.9 }}>
        <p style={{ marginBottom: 24 }}>By using Lucky Money Records services, you agree to these terms.</p>
        <Section title="Studio Bookings">Sessions are confirmed upon deposit payment. Cancellations with less than 48 hours notice forfeit the deposit. See our Booking Policy for full details.</Section>
        <Section title="Beat Licensing">Beat licenses are granted for the specific use outlined in your selected license tier. Exclusive licenses remove the beat from public sale. All licenses are subject to our Beat Licensing Terms.</Section>
        <Section title="Intellectual Property">All music, beats, and content produced by Lucky Money Records remain the intellectual property of the label unless explicitly transferred in writing.</Section>
        <Section title="Governing Law">These terms are governed by the laws of Jamaica.</Section>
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
