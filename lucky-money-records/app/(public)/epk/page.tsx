import Link from "next/link";

export const metadata = { title: "Electronic Press Kit | Lucky Money Records" };

export default function EpkPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 960, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Press Kit</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 80px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 48 }}>
        ELECTRONIC PRESS KIT
      </h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
        {EPK_SECTIONS.map((s) => (
          <div key={s.title} style={{ background: "var(--graphite)", borderRadius: 4, padding: "28px", border: "1px solid rgba(212,175,55,0.08)" }}>
            <p style={{ color: "var(--gold)", fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>{s.label}</p>
            <h3 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 16, marginBottom: 10 }}>{s.title}</h3>
            <p style={{ color: "var(--silver)", fontSize: 13, lineHeight: 1.7 }}>{s.body}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 48, display: "flex", gap: 16 }}>
        <a
          href="/api/epk/download"
          style={{ background: "var(--gold)", color: "#080808", padding: "14px 32px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}
        >
          Download EPK (PDF)
        </a>
        <Link href="/contact" style={{ border: "1px solid rgba(212,175,55,0.3)", color: "var(--gold)", padding: "14px 32px", fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
          Press Inquiry
        </Link>
      </div>
    </main>
  );
}

const EPK_SECTIONS = [
  { label: "Bio", title: "Omar 'Cash' Upstate", body: "Jamaican-born producer and recording artist fusing dancehall, afrobeats, and trap into a singular global sound. Founder and CEO of Lucky Money Records." },
  { label: "Label", title: "Lucky Money Records", body: "Independent label founded in Jamaica with a roster of Caribbean and diaspora artists pushing the boundaries of authentic sound." },
  { label: "Studio", title: "World-Class Recording", body: "State-of-the-art recording facility in Jamaica offering full recording, mixing, mastering, and production services." },
  { label: "Contact", title: "Bookings & Press", body: "For media inquiries, booking requests, and licensing opportunities contact the Lucky Money Records team directly." },
];
