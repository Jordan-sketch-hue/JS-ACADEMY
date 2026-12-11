export const metadata = { title: "Booking Policy | Lucky Money Records" };

export default function BookingPolicyPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 760, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(40px, 6vw, 64px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 48 }}>BOOKING POLICY</h1>
      <div style={{ color: "var(--silver)", fontSize: 15, lineHeight: 1.9 }}>
        <Section title="Deposits">A 50% deposit is required to confirm all studio bookings. The remaining balance is due on the day of your session.</Section>
        <Section title="Cancellations">Cancel at least 48 hours in advance for a full deposit refund. Cancellations within 48 hours forfeit the deposit. No-shows forfeit full payment.</Section>
        <Section title="Rescheduling">Sessions may be rescheduled once at no charge with at least 24 hours notice. Additional rescheduling incurs a $50 administrative fee.</Section>
        <Section title="Studio Rules">No outside food or drink in the main recording room. Maximum 3 guests per artist. The studio reserves the right to end sessions for disruptive behavior without refund.</Section>
        <Section title="Overtime">Sessions running over booked time are charged at the standard hourly rate plus 20% overtime premium.</Section>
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
