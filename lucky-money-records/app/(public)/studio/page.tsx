import Link from "next/link";
import { getPublishedServices } from "@/lib/db/queries";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Studio | Lucky Money Records" };

export default async function StudioPage() {
  const services = await getPublishedServices().catch(() => []);

  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 1280, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Recording Studio</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 96px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 24 }}>
        STUDIO SERVICES
      </h1>
      <p style={{ color: "var(--silver)", fontSize: 16, maxWidth: 560, lineHeight: 1.8, marginBottom: 64 }}>
        A professional environment designed for artists who take their craft seriously. Industry-standard equipment, experienced engineers, creative direction.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 24, marginBottom: 64 }}>
        {(services.length > 0 ? services : DEFAULT_SERVICES).map((s: any) => (
          <div key={s.id ?? s.name} style={{ background: "var(--graphite)", borderRadius: 4, padding: "32px 28px", border: "1px solid rgba(212,175,55,0.08)" }}>
            <p style={{ color: "var(--gold)", fontSize: 24, marginBottom: 16 }}>{s.icon ?? "🎙"}</p>
            <h3 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 17, marginBottom: 10 }}>{s.name}</h3>
            <p style={{ color: "var(--silver)", fontSize: 14, lineHeight: 1.7, marginBottom: 20 }}>{s.description ?? s.shortDescription ?? ""}</p>
            {s.baseRateUsd && (
              <p style={{ color: "var(--gold)", fontSize: 14, fontWeight: 600 }}>From ${Number(s.baseRateUsd).toFixed(0)}/hr</p>
            )}
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", padding: "64px 32px", background: "var(--graphite)", borderRadius: 4, border: "1px solid rgba(212,175,55,0.1)" }}>
        <h2 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(32px, 4vw, 56px)", color: "var(--platinum)", letterSpacing: "0.04em", marginBottom: 16 }}>
          READY TO RECORD?
        </h2>
        <p style={{ color: "var(--silver)", fontSize: 15, marginBottom: 32 }}>Book your studio session and bring your vision to life.</p>
        <Link href="/book" style={{ background: "var(--gold)", color: "#080808", padding: "14px 40px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
          Book a Session
        </Link>
      </div>
    </main>
  );
}

const DEFAULT_SERVICES = [
  { name: "Recording Sessions", description: "Professional recording with top-tier microphones, preamps, and acoustically treated rooms.", icon: "🎙", baseRateUsd: 150 },
  { name: "Mixing", description: "Polished, balanced mixes that translate across all playback systems.", icon: "🎚", baseRateUsd: 200 },
  { name: "Mastering", description: "Loudness-optimized, streaming-ready masters for all major platforms.", icon: "💿", baseRateUsd: 100 },
  { name: "Beat Production", description: "Custom instrumentals crafted to your style, energy, and target market.", icon: "🥁", baseRateUsd: 300 },
  { name: "Artist Development", description: "Branding, image consulting, and performance coaching for emerging artists.", icon: "⭐", baseRateUsd: null },
  { name: "Full Projects", description: "EP and album packages — recording, mixing, mastering, and delivery.", icon: "📀", baseRateUsd: null },
];
