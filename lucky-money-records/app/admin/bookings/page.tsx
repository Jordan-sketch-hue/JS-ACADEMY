import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Bookings | Lucky Money HQ" };

export default async function BookingsPage() {
  await requireAdmin();
  const bookings = await getSql()`
    SELECT b.*, u.first_name, u.last_name, u.email, s.name as service_name
    FROM lmr_bookings b
    LEFT JOIN lmr_clients u ON b.client_id = u.id
    LEFT JOIN lmr_studio_services s ON b.service_id = s.id
    ORDER BY b.created_at DESC
    LIMIT 100
  `.catch(() => []);

  const STATUS_COLORS: Record<string, string> = {
    pending: "#D4AF37",
    confirmed: "#009B3A",
    completed: "#969696",
    cancelled: "#cc3333",
    no_show: "#cc3333",
  };

  return (
    <div style={{ padding: 32 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>CRM</p>
          <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>BOOKINGS</h1>
        </div>
      </div>

      <div style={{ background: "var(--graphite)", borderRadius: 6, border: "1px solid rgba(212,175,55,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
              {["Client", "Service", "Date", "Duration", "Status", "Actions"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: "var(--silver)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: "40px 16px", textAlign: "center", color: "var(--silver)" }}>No bookings yet.</td></tr>
            ) : (
              bookings.map((b: any) => (
                <tr key={b.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <td style={{ padding: "14px 16px", color: "var(--platinum)", fontSize: 13 }}>
                    {b.first_name} {b.last_name}<br />
                    <span style={{ color: "var(--silver)", fontSize: 11 }}>{b.email}</span>
                  </td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{b.service_name ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>
                    {b.preferred_date ? new Date(b.preferred_date).toLocaleDateString() : "—"}
                  </td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{b.duration_hours ? `${b.duration_hours}h` : "—"}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ background: `${STATUS_COLORS[b.status] ?? "#666"}22`, color: STATUS_COLORS[b.status] ?? "#666", padding: "3px 10px", borderRadius: 3, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      {b.status}
                    </span>
                  </td>
                  <td style={{ padding: "14px 16px" }}>
                    <a href={`/admin/bookings/${b.id}`} style={{ color: "var(--gold)", fontSize: 12, textDecoration: "none" }}>View →</a>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
