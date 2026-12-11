import { getPublishedServices } from "@/lib/db/queries";

export const metadata = { title: "Book a Session | Lucky Money Records" };

export default async function BookPage() {
  const services = await getPublishedServices().catch(() => []);

  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 760, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Studio Bookings</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 80px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 32 }}>
        BOOK A SESSION
      </h1>
      <p style={{ color: "var(--silver)", fontSize: 15, lineHeight: 1.8, marginBottom: 48 }}>
        Fill in your details and we'll confirm your booking within 24 hours. For urgent inquiries call us directly.
      </p>
      <form action="/api/bookings" method="POST" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="First Name" name="firstName" required />
          <Field label="Last Name" name="lastName" required />
        </div>
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" />
        <div>
          <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Service *</label>
          <select name="serviceId" required style={{ width: "100%", background: "var(--graphite)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 4, padding: "12px 16px", color: "var(--platinum)", fontSize: 14, fontFamily: "var(--font-body)", boxSizing: "border-box" }}>
            <option value="">Select a service...</option>
            {(services.length > 0 ? services : DEFAULT_SERVICES).map((s: any) => (
              <option key={s.id ?? s.name} value={s.id ?? s.name}>{s.name}</option>
            ))}
          </select>
        </div>
        <Field label="Preferred Date" name="preferredDate" type="date" />
        <Field label="Session Duration (hours)" name="durationHours" type="number" />
        <div>
          <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Project Notes</label>
          <textarea name="notes" rows={5} style={{ width: "100%", background: "var(--graphite)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 4, padding: "12px 16px", color: "var(--platinum)", fontSize: 14, fontFamily: "var(--font-body)", resize: "vertical", boxSizing: "border-box" }} placeholder="Tell us about your project, genre, goals..." />
        </div>
        <button type="submit" style={{ background: "var(--gold)", color: "#080808", padding: "14px 32px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", border: "none", borderRadius: 2, cursor: "pointer", alignSelf: "flex-start" }}>
          Request Booking
        </button>
      </form>
    </main>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
        {label} {required && "*"}
      </label>
      <input type={type} name={name} required={required} style={{ width: "100%", background: "var(--graphite)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 4, padding: "12px 16px", color: "var(--platinum)", fontSize: 14, fontFamily: "var(--font-body)", boxSizing: "border-box" }} />
    </div>
  );
}

const DEFAULT_SERVICES = [
  { name: "Recording Session" },
  { name: "Mixing" },
  { name: "Mastering" },
  { name: "Beat Production" },
  { name: "Artist Development" },
];
