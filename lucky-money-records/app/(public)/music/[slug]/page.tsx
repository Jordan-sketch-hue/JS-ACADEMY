import { notFound } from "next/navigation";
import Link from "next/link";
import { getReleaseBySlug } from "@/lib/db/queries";

export const dynamic = 'force-dynamic';


export default async function ReleasePage({ params }: { params: { slug: string } }) {
  const release = await getReleaseBySlug(params.slug).catch(() => null);
  if (!release) notFound();

  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 960, margin: "0 auto" }}>
      <Link href="/music" style={{ color: "var(--silver)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", fontFamily: "var(--font-body)" }}>
        ← Back to Music
      </Link>
      <div style={{ marginTop: 40, display: "grid", gridTemplateColumns: "280px 1fr", gap: 48 }}>
        <div style={{ aspectRatio: "1", background: (release as any).coverArtUrl ? `url(${(release as any).coverArtUrl}) center/cover` : "linear-gradient(135deg, #1B1B1B, #111)", borderRadius: 4 }} />
        <div>
          <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>{(release as any).releaseType}</p>
          <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(36px, 5vw, 64px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 16 }}>{(release as any).title}</h1>
          <p style={{ color: "var(--silver)", fontSize: 14, marginBottom: 24 }}>
            {(release as any).releaseDate ? new Date((release as any).releaseDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : ""}
          </p>
          {(release as any).description && (
            <p style={{ color: "var(--silver)", fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>{(release as any).description}</p>
          )}
          {(release as any).streamingLinks && Object.keys((release as any).streamingLinks).length > 0 && (
            <div>
              <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 12 }}>Stream Now</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                {Object.entries((release as any).streamingLinks).map(([platform, url]: [string, any]) => (
                  <a key={platform} href={url} target="_blank" rel="noopener noreferrer"
                    style={{ background: "var(--graphite)", color: "var(--platinum)", padding: "8px 16px", borderRadius: 20, fontSize: 12, textDecoration: "none", border: "1px solid rgba(212,175,55,0.1)" }}>
                    {platform}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
