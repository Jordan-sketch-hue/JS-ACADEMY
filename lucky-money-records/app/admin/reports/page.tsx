import { requireAdmin } from "@/lib/auth";

export const dynamic = 'force-dynamic';
export const metadata = { title: "Reports | Lucky Money HQ" };
export default async function ReportsPage() {
  await requireAdmin();
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Analytics</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>REPORTS</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {["Revenue Report", "Booking Summary", "Beat Store Performance", "Client Acquisition"].map((r) => (
          <div key={r} style={{ background: "var(--graphite)", borderRadius: 6, padding: "24px", border: "1px solid rgba(212,175,55,0.08)" }}>
            <p style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{r}</p>
            <p style={{ color: "var(--silver)", fontSize: 12 }}>Data available once transactions are recorded.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
