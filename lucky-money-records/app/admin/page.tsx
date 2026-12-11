import { requireAdmin } from "@/lib/auth";
import { getDashboardStats } from "@/lib/db/admin-queries";

export const dynamic = 'force-dynamic';

export const metadata = { title: "Lucky Money HQ" };

export default async function AdminDashboard() {
  await requireAdmin();
  const stats = await getDashboardStats().catch(() => null);

  const STAT_CARDS = [
    { label: "Total Bookings", value: Number(stats?.bookings?.new_inquiries ?? 0) + Number(stats?.bookings?.today_sessions ?? 0), sub: `${Number(stats?.bookings?.awaiting_deposit ?? 0)} awaiting deposit` },
    { label: "Upcoming (7 days)", value: stats?.bookings?.upcoming_7d ?? 0, sub: "sessions" },
    { label: "Beat Plays", value: stats?.beats?.total_published ?? 0, sub: "published beats" },
    { label: "Revenue (USD)", value: `$${Number(stats?.revenue?.total_usd ?? 0).toLocaleString()}`, sub: "all time" },
    { label: "Revenue (JMD)", value: `J$${Number(stats?.revenue?.total_jmd ?? 0).toLocaleString()}`, sub: "all time" },
    { label: "Subscribers", value: stats?.subscribers?.total ?? 0, sub: "active" },
  ];

  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Admin</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 48, color: "var(--platinum)", letterSpacing: "0.04em" }}>
          LUCKY MONEY HQ
        </h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 40 }}>
        {STAT_CARDS.map((card) => (
          <div key={card.label} style={{ background: "var(--graphite)", borderRadius: 6, padding: "24px", border: "1px solid rgba(212,175,55,0.08)" }}>
            <p style={{ color: "var(--silver)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>{card.label}</p>
            <p style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 36, marginBottom: 4 }}>{card.value}</p>
            <p style={{ color: "var(--silver)", fontSize: 12 }}>{card.sub}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {QUICK_LINKS.map((link) => (
          <a key={link.href} href={link.href} style={{ background: "var(--graphite)", borderRadius: 6, padding: "20px 24px", border: "1px solid rgba(212,175,55,0.08)", textDecoration: "none", display: "block" }}>
            <p style={{ color: "var(--gold)", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{link.title}</p>
            <p style={{ color: "var(--silver)", fontSize: 12 }}>{link.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

const QUICK_LINKS = [
  { href: "/admin/bookings", title: "Manage Bookings", desc: "View and confirm session inquiries" },
  { href: "/admin/beats", title: "Beat Store", desc: "Upload and manage beats" },
  { href: "/admin/clients", title: "Client CRM", desc: "Browse and manage clients" },
  { href: "/admin/finance", title: "Finance", desc: "Track revenue and transactions" },
];
