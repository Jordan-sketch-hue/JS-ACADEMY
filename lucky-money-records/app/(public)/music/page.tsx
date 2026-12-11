import Link from "next/link";
import { getPublishedReleases } from "@/lib/db/queries";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Music | Lucky Money Records" };

export default async function MusicPage() {
  const releases = await getPublishedReleases(50).catch(() => []);

  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 1280, margin: "0 auto" }}>
      <PageHeader label="Discography" title="THE MUSIC" />
      {releases.length === 0 ? (
        <p style={{ color: "var(--silver)", textAlign: "center", marginTop: 80 }}>Music coming soon.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 24, marginTop: 48 }}>
          {releases.map((r: any) => (
            <Link key={r.id} href={`/music/${r.slug}`} style={{ textDecoration: "none" }}>
              <div style={{ background: "var(--graphite)", borderRadius: 4, overflow: "hidden", border: "1px solid rgba(212,175,55,0.08)" }}>
                <div style={{ aspectRatio: "1", background: r.coverArtUrl ? `url(${r.coverArtUrl}) center/cover` : "linear-gradient(135deg, #1B1B1B, #111)" }} />
                <div style={{ padding: 16 }}>
                  <p style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 14 }}>{r.title}</p>
                  <p style={{ color: "var(--silver)", fontSize: 12, marginTop: 4 }}>
                    {r.releaseType} · {r.releaseDate ? new Date(r.releaseDate).getFullYear() : ""}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}

function PageHeader({ label, title }: { label: string; title: string }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>{label}</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 96px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1 }}>{title}</h1>
    </div>
  );
}
