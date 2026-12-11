import Link from "next/link";

export const metadata = { title: "The Label | Lucky Money Records" };

export default function LabelPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Independent Label</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 96px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 32 }}>
        LUCKY MONEY RECORDS
      </h1>
      <p style={{ color: "var(--silver)", fontSize: 16, lineHeight: 1.9, maxWidth: 640, marginBottom: 64 }}>
        Founded on the belief that Caribbean artists deserve world-class infrastructure, Lucky Money Records provides recording, distribution, marketing, and management services for independent artists.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24, marginBottom: 64 }}>
        {LABEL_PILLARS.map((p) => (
          <div key={p.title} style={{ background: "var(--graphite)", borderRadius: 4, padding: "28px", border: "1px solid rgba(212,175,55,0.08)" }}>
            <p style={{ color: "var(--gold)", fontSize: 24, marginBottom: 12 }}>{p.icon}</p>
            <h3 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 15, marginBottom: 8 }}>{p.title}</h3>
            <p style={{ color: "var(--silver)", fontSize: 13, lineHeight: 1.7 }}>{p.body}</p>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        <Link href="/about" style={{ background: "var(--gold)", color: "#080808", padding: "14px 32px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>Meet Cash Upstate</Link>
        <Link href="/contact" style={{ border: "1px solid rgba(212,175,55,0.3)", color: "var(--gold)", padding: "14px 32px", fontFamily: "var(--font-body)", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>Artist Submissions</Link>
      </div>
    </main>
  );
}

const LABEL_PILLARS = [
  { icon: "🎙", title: "Recording", body: "Professional studio facility with state-of-the-art equipment and experienced engineers." },
  { icon: "🌍", title: "Distribution", body: "Global distribution across all major streaming platforms and physical retail." },
  { icon: "📣", title: "Marketing", body: "Social media strategy, content production, and PR for emerging and established artists." },
  { icon: "⚖️", title: "Management", body: "Career guidance, deal negotiation, and long-term artist development." },
];
