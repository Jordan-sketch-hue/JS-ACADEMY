import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';
export const metadata = { title: "Licenses | Lucky Money HQ" };
export default async function LicensesPage() {
  await requireAdmin();
  const licenses = await getSql()`
    SELECT li.*, b.title as beat_title, lt.name as tier_name, c.first_name, c.last_name, c.email
    FROM lmr_beat_license_inquiries li
    LEFT JOIN lmr_beats b ON li.beat_id = b.id
    LEFT JOIN lmr_beat_license_tiers lt ON li.license_tier_id = lt.id
    LEFT JOIN lmr_clients c ON li.client_id = c.id
    ORDER BY li.created_at DESC LIMIT 100
  `.catch(() => []);
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Beat Licensing</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>LICENSES</h1>
      </div>
      <div style={{ background: "var(--graphite)", borderRadius: 6, border: "1px solid rgba(212,175,55,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
              {["Beat", "Client", "Tier", "Status", "Date"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: "var(--silver)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {licenses.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: "40px 16px", textAlign: "center", color: "var(--silver)" }}>No license inquiries yet.</td></tr>
            ) : (
              licenses.map((l: any) => (
                <tr key={l.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <td style={{ padding: "14px 16px", color: "var(--platinum)", fontSize: 13 }}>{l.beat_title ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{l.first_name} {l.last_name}<br /><span style={{ fontSize: 11 }}>{l.email}</span></td>
                  <td style={{ padding: "14px 16px", color: "var(--gold)", fontSize: 13 }}>{l.tier_name ?? "—"}</td>
                  <td style={{ padding: "14px 16px" }}><span style={{ background: "rgba(212,175,55,0.1)", color: "var(--gold)", padding: "3px 10px", borderRadius: 3, fontSize: 11, textTransform: "uppercase" }}>{l.status}</span></td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 12 }}>{l.created_at ? new Date(l.created_at).toLocaleDateString() : "—"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
