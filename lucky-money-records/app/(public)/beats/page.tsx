import Link from "next/link";
import { getPublishedBeats, getLicenseTiers } from "@/lib/db/queries";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Beat Store | Lucky Money Records" };

export default async function BeatsPage() {
  const [beats, tiers] = await Promise.all([
    getPublishedBeats(100).catch(() => []),
    getLicenseTiers().catch(() => []),
  ]);

  return (
    <main style={{ padding: "120px 24px 100px", maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ marginBottom: 48 }}>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Beat Store</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 96px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 16 }}>
          INSTRUMENTALS
        </h1>
        <p style={{ color: "var(--silver)", fontSize: 15, maxWidth: 560 }}>
          License beats for your next hit. Preview in browser — download after licensing.
        </p>
      </div>

      {/* License tiers */}
      {tiers.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 64 }}>
          {tiers.map((t: any) => (
            <div key={t.id} style={{ background: "var(--graphite)", borderRadius: 4, padding: "20px", border: `1px solid ${t.isExclusive ? "var(--gold)" : "rgba(212,175,55,0.1)"}` }}>
              <p style={{ color: t.isExclusive ? "var(--gold)" : "var(--platinum)", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{t.name}</p>
              <p style={{ color: "var(--gold)", fontSize: 20, fontWeight: 700 }}>${Number(t.priceUsd).toFixed(0)}</p>
              {t.description && <p style={{ color: "var(--silver)", fontSize: 12, marginTop: 8, lineHeight: 1.5 }}>{t.description}</p>}
            </div>
          ))}
        </div>
      )}

      {beats.length === 0 ? (
        <p style={{ color: "var(--silver)", textAlign: "center", marginTop: 80 }}>Beats dropping soon.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {beats.map((beat: any, i: number) => (
            <BeatRow key={beat.id} beat={beat} index={i + 1} />
          ))}
        </div>
      )}
    </main>
  );
}

function BeatRow({ beat, index }: { beat: any; index: number }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "40px 48px 1fr auto auto auto",
      alignItems: "center",
      gap: 16,
      padding: "12px 16px",
      background: "var(--graphite)",
      borderRadius: 4,
      border: "1px solid transparent",
    }}>
      <span style={{ color: "var(--silver)", fontSize: 12, textAlign: "center" }}>{index}</span>
      <div style={{
        width: 48, height: 48, borderRadius: 4,
        background: beat.coverArtUrl ? `url(${beat.coverArtUrl}) center/cover` : "linear-gradient(135deg, #1B1B1B, #111)",
        flexShrink: 0,
      }} />
      <div>
        <Link href={`/beats/${beat.slug}`} style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>{beat.title}</Link>
        <p style={{ color: "var(--silver)", fontSize: 12, marginTop: 2 }}>
          {[beat.bpm ? `${beat.bpm} BPM` : null, beat.keySignature, beat.mood].filter(Boolean).join(" · ")}
        </p>
      </div>
      <span style={{ color: "var(--silver)", fontSize: 12, whiteSpace: "nowrap" }}>{beat.genrePrimary ?? ""}</span>
      <span style={{ color: "var(--gold)", fontSize: 14, fontWeight: 700 }}>${Number(beat.priceUsd).toFixed(0)}</span>
      <Link href={`/beats/${beat.slug}`}
        style={{ background: "var(--gold)", color: "#080808", padding: "6px 14px", borderRadius: 2, fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", whiteSpace: "nowrap" }}>
        License
      </Link>
    </div>
  );
}
