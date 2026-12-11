import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Releases | Lucky Money HQ" };

export default async function ReleasesPage() {
  await requireAdmin();
  const releases = await getSql()`
    SELECT * FROM lmr_releases ORDER BY created_at DESC LIMIT 100
  `.catch(() => []);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Discography</p>
          <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>RELEASES</h1>
        </div>
        <a href="/admin/releases/new" style={{ background: "var(--gold)", color: "#080808", padding: "10px 24px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
          + Add Release
        </a>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {releases.length === 0 ? (
          <p style={{ color: "var(--silver)", gridColumn: "1/-1", textAlign: "center", padding: 40 }}>No releases yet.</p>
        ) : (
          releases.map((r: any) => (
            <div key={r.id} style={{ background: "var(--graphite)", borderRadius: 6, overflow: "hidden", border: "1px solid rgba(212,175,55,0.08)" }}>
              <div style={{ aspectRatio: "1", background: r.cover_art_url ? `url(${r.cover_art_url}) center/cover` : "linear-gradient(135deg, #1B1B1B, #111)" }} />
              <div style={{ padding: "16px" }}>
                <p style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{r.title}</p>
                <p style={{ color: "var(--silver)", fontSize: 12 }}>{r.artist_name ?? "Cash Upstate"} · {r.release_type}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <span style={{ background: r.status === "published" ? "#009B3A22" : "#D4AF3722", color: r.status === "published" ? "#009B3A" : "#D4AF37", padding: "2px 8px", borderRadius: 3, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>{r.status}</span>
                  <a href={`/admin/releases/${r.id}`} style={{ color: "var(--gold)", fontSize: 11, textDecoration: "none" }}>Edit →</a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
