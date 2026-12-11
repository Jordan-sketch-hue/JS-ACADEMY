import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Clients | Lucky Money HQ" };

export default async function ClientsPage() {
  await requireAdmin();
  const clients = await getSql()`
    SELECT * FROM lmr_clients ORDER BY created_at DESC LIMIT 100
  `.catch(() => []);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>CRM</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>CLIENTS</h1>
      </div>

      <div style={{ background: "var(--graphite)", borderRadius: 6, border: "1px solid rgba(212,175,55,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
              {["Name", "Email", "Phone", "Client Type", "Tags", "Joined"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: "var(--silver)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clients.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: "40px 16px", textAlign: "center", color: "var(--silver)" }}>No clients yet.</td></tr>
            ) : (
              clients.map((c: any) => (
                <tr key={c.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <td style={{ padding: "14px 16px", color: "var(--platinum)", fontSize: 13, fontWeight: 500 }}>{c.first_name} {c.last_name}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{c.email ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{c.phone ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{c.client_type ?? "general"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 11 }}>
                    {(c.tags ?? []).join(", ") || "—"}
                  </td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 12 }}>
                    {c.created_at ? new Date(c.created_at).toLocaleDateString() : "—"}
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
