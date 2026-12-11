import { requireAdmin } from "@/lib/auth";

export const dynamic = 'force-dynamic';
export const metadata = { title: "Marketing | Lucky Money HQ" };
export default async function MarketingPage() {
  await requireAdmin();
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Campaigns</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>MARKETING</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
        {["Newsletter Subscribers", "Email Campaigns", "Social Analytics", "Press Contacts"].map((item) => (
          <div key={item} style={{ background: "var(--graphite)", borderRadius: 6, padding: "24px", border: "1px solid rgba(212,175,55,0.08)" }}>
            <p style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{item}</p>
            <p style={{ color: "var(--silver)", fontSize: 12 }}>Coming soon</p>
          </div>
        ))}
      </div>
    </div>
  );
}
