import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Beats | Lucky Money HQ" };

export default async function AdminBeatsPage() {
  await requireAdmin();
  const beats = await getSql()`
    SELECT b.*, c.name as category_name
    FROM lmr_beats b
    LEFT JOIN lmr_beat_categories c ON b.category_id = c.id
    ORDER BY b.created_at DESC
    LIMIT 100
  `.catch(() => []);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Beat Store</p>
          <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>BEATS</h1>
        </div>
        <a href="/admin/beats/new" style={{ background: "var(--gold)", color: "#080808", padding: "10px 24px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none", borderRadius: 2 }}>
          + Upload Beat
        </a>
      </div>

      <div style={{ background: "var(--graphite)", borderRadius: 6, border: "1px solid rgba(212,175,55,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
              {["Title", "BPM", "Key", "Category", "Price (USD)", "Status", "Plays"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: "var(--silver)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {beats.length === 0 ? (
              <tr><td colSpan={7} style={{ padding: "40px 16px", textAlign: "center", color: "var(--silver)" }}>No beats uploaded yet.</td></tr>
            ) : (
              beats.map((b: any) => (
                <tr key={b.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <td style={{ padding: "14px 16px", color: "var(--platinum)", fontSize: 13, fontWeight: 500 }}>{b.title}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{b.bpm ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{b.key_signature ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{b.category_name ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--gold)", fontSize: 13 }}>${Number(b.price_usd ?? 0).toFixed(0)}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ background: b.status === "published" ? "#009B3A22" : "#D4AF3722", color: b.status === "published" ? "#009B3A" : "#D4AF37", padding: "3px 10px", borderRadius: 3, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      {b.status}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{b.play_count ?? 0}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
