export const metadata = { title: "Contact | Lucky Money Records" };

export default function ContactPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 720, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Get In Touch</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 80px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 32 }}>
        CONTACT
      </h1>
      <p style={{ color: "var(--silver)", fontSize: 16, lineHeight: 1.8, marginBottom: 48 }}>
        For bookings, licensing, artist inquiries, or press — reach out below and we'll respond within 24 hours.
      </p>
      <ContactForm />
    </main>
  );
}

function ContactForm() {
  return (
    <form action="/api/contact" method="POST" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <FormField label="First Name" name="firstName" required />
        <FormField label="Last Name" name="lastName" required />
      </div>
      <FormField label="Email" name="email" type="email" required />
      <FormField label="Subject" name="subject" required />
      <div>
        <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Message *</label>
        <textarea
          name="message"
          required
          rows={6}
          style={{
            width: "100%",
            background: "var(--graphite)",
            border: "1px solid rgba(212,175,55,0.15)",
            borderRadius: 4,
            padding: "12px 16px",
            color: "var(--platinum)",
            fontSize: 14,
            fontFamily: "var(--font-body)",
            resize: "vertical",
            boxSizing: "border-box",
          }}
        />
      </div>
      <button
        type="submit"
        style={{
          background: "var(--gold)",
          color: "#080808",
          padding: "14px 32px",
          fontFamily: "var(--font-body)",
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          border: "none",
          borderRadius: 2,
          cursor: "pointer",
          alignSelf: "flex-start",
        }}
      >
        Send Message
      </button>
    </form>
  );
}

function FormField({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
        {label} {required && "*"}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        style={{
          width: "100%",
          background: "var(--graphite)",
          border: "1px solid rgba(212,175,55,0.15)",
          borderRadius: 4,
          padding: "12px 16px",
          color: "var(--platinum)",
          fontSize: 14,
          fontFamily: "var(--font-body)",
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}
