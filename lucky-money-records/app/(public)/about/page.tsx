import Link from "next/link";

export const metadata = { title: "About | Lucky Money Records" };

export default function AboutPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 960, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>The Artist</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 96px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 48 }}>
        CASH UPSTATE
      </h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
        <div>
          <div style={{ aspectRatio: "4/5", background: "linear-gradient(135deg, #1B1B1B 0%, #111 100%)", borderRadius: 4, border: "1px solid rgba(212,175,55,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
            <span style={{ fontFamily: "var(--font-headline)", fontSize: 48, color: "rgba(212,175,55,0.15)", letterSpacing: "0.1em" }}>CASH</span>
          </div>
        </div>
        <div>
          <p style={{ color: "var(--silver)", fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
            Omar "Cash" Upstate is a Jamaican-born producer, recording artist, and label CEO with a sound that defies borders. Drawing from dancehall, afrobeats, hip-hop, and trap, his music represents the authentic Caribbean creative experience on a global stage.
          </p>
          <p style={{ color: "var(--silver)", fontSize: 16, lineHeight: 1.9, marginBottom: 24 }}>
            Founded with a vision to amplify independent Jamaican talent, Lucky Money Records has become a creative hub — a studio, a label, and a launching pad for artists who refuse to compromise their sound.
          </p>
          <p style={{ color: "var(--silver)", fontSize: 16, lineHeight: 1.9, marginBottom: 40 }}>
            The name says it all. Lucky Money Records is built on work ethic, vision, and the belief that the best music comes from artists who own their story.
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <Link href="/epk" style={{ border: "1px solid var(--gold)", color: "var(--gold)", padding: "12px 24px", fontFamily: "var(--font-body)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
              Download EPK
            </Link>
            <Link href="/contact" style={{ color: "var(--silver)", padding: "12px 24px", fontFamily: "var(--font-body)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}>
              Contact →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
