import { requireAdmin } from "@/lib/auth";

export const dynamic = 'force-dynamic';
export const metadata = { title: "Settings | Lucky Money HQ" };
export default async function SettingsPage() {
  await requireAdmin();
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Admin</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>SETTINGS</h1>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 800 }}>
        {SETTING_SECTIONS.map((s) => (
          <div key={s.title} style={{ background: "var(--graphite)", borderRadius: 6, padding: "24px", border: "1px solid rgba(212,175,55,0.08)" }}>
            <h3 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 14, marginBottom: 8 }}>{s.title}</h3>
            <p style={{ color: "var(--silver)", fontSize: 13, lineHeight: 1.6 }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
const SETTING_SECTIONS = [
  { title: "Site Settings", desc: "Manage site title, description, contact info, and social links." },
  { title: "Email Notifications", desc: "Configure booking and inquiry email notifications." },
  { title: "Payment Settings", desc: "Connect payment processor and configure pricing." },
  { title: "Media Storage", desc: "Configure Cloudflare R2 bucket for audio and cover art." },
  { title: "Admin Users", desc: "Manage admin roles and permissions." },
  { title: "API Keys", desc: "Manage integration keys for third-party services." },
];
