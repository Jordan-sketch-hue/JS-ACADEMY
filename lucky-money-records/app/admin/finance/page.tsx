import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Finance | Lucky Money HQ" };

export default async function FinancePage() {
  await requireAdmin();
  const transactions = await getSql()`
    SELECT * FROM lmr_financial_transactions ORDER BY transaction_date DESC LIMIT 100
  `.catch(() => []);

  const totalRevenue = transactions
    .filter((t: any) => t.type === "income")
    .reduce((sum: number, t: any) => sum + Number(t.amount_usd ?? 0), 0);

  const totalExpenses = transactions
    .filter((t: any) => t.type === "expense")
    .reduce((sum: number, t: any) => sum + Number(t.amount_usd ?? 0), 0);

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Financial Records</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>FINANCE</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
        <StatCard label="Total Revenue (USD)" value={`$${totalRevenue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} />
        <StatCard label="Total Expenses (USD)" value={`$${totalExpenses.toLocaleString("en-US", { minimumFractionDigits: 2 })}`} />
        <StatCard label="Net (USD)" value={`$${(totalRevenue - totalExpenses).toLocaleString("en-US", { minimumFractionDigits: 2 })}`} positive={totalRevenue >= totalExpenses} />
      </div>

      <div style={{ background: "var(--graphite)", borderRadius: 6, border: "1px solid rgba(212,175,55,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
              {["Date", "Description", "Category", "Type", "Amount (USD)", "Currency"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: "var(--silver)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.length === 0 ? (
              <tr><td colSpan={6} style={{ padding: "40px 16px", textAlign: "center", color: "var(--silver)" }}>No transactions yet.</td></tr>
            ) : (
              transactions.map((t: any) => (
                <tr key={t.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 13 }}>{t.transaction_date ? new Date(t.transaction_date).toLocaleDateString() : "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--platinum)", fontSize: 13 }}>{t.description ?? "—"}</td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 12 }}>{t.category ?? "—"}</td>
                  <td style={{ padding: "14px 16px" }}>
                    <span style={{ color: t.type === "income" ? "#009B3A" : "#cc3333", fontSize: 12, textTransform: "uppercase" }}>{t.type}</span>
                  </td>
                  <td style={{ padding: "14px 16px", color: t.type === "income" ? "#009B3A" : "#cc3333", fontSize: 13, fontWeight: 600 }}>
                    {t.type === "expense" ? "−" : "+"}${Number(t.amount_usd ?? 0).toFixed(2)}
                  </td>
                  <td style={{ padding: "14px 16px", color: "var(--silver)", fontSize: 12 }}>{t.currency ?? "USD"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ label, value, positive }: { label: string; value: string; positive?: boolean }) {
  return (
    <div style={{ background: "var(--graphite)", borderRadius: 6, padding: "24px", border: "1px solid rgba(212,175,55,0.08)" }}>
      <p style={{ color: "var(--silver)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>{label}</p>
      <p style={{ color: positive === false ? "#cc3333" : positive === true ? "#009B3A" : "var(--platinum)", fontWeight: 700, fontSize: 28 }}>{value}</p>
    </div>
  );
}
