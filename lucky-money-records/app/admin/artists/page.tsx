import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';
export const metadata = { title: "Artists | Lucky Money HQ" };
export default async function ArtistsPage() {
  await requireAdmin();
  const artists = await getSql()`SELECT * FROM lmr_artists ORDER BY created_at DESC LIMIT 100`.catch(() => []);
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Roster</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>ARTISTS</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {artists.length === 0 ? <p style={{ color: "var(--silver)", gridColumn: "1/-1", textAlign: "center", padding: 40 }}>No artists yet.</p> :
          artists.map((a: any) => (
            <div key={a.id} style={{ background: "var(--graphite)", borderRadius: 6, padding: "24px", border: "1px solid rgba(212,175,55,0.08)" }}>
              <p style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{a.stage_name ?? a.legal_name}</p>
              <p style={{ color: "var(--silver)", fontSize: 12, marginBottom: 12 }}>{a.genre ?? "—"}</p>
              <span style={{ background: a.status === "active" ? "#009B3A22" : "#66666622", color: a.status === "active" ? "#009B3A" : "#666", padding: "2px 8px", borderRadius: 3, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>{a.status ?? "unknown"}</span>
            </div>
          ))}
      </div>
    </div>
  );
}
