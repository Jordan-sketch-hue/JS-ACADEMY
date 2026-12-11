"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: "⬛" },
  { href: "/admin/bookings", label: "Bookings", icon: "📅" },
  { href: "/admin/clients", label: "Clients", icon: "👤" },
  { href: "/admin/artists", label: "Artists", icon: "🎤" },
  { href: "/admin/releases", label: "Releases", icon: "💿" },
  { href: "/admin/beats", label: "Beats", icon: "🎵" },
  { href: "/admin/licenses", label: "Licenses", icon: "📄" },
  { href: "/admin/projects", label: "Projects", icon: "📁" },
  { href: "/admin/finance", label: "Finance", icon: "💰" },
  { href: "/admin/media", label: "Media", icon: "🖼" },
  { href: "/admin/marketing", label: "Marketing", icon: "📣" },
  { href: "/admin/reports", label: "Reports", icon: "📊" },
  { href: "/admin/settings", label: "Settings", icon: "⚙️" },
];

export function AdminNav({ admin }: { admin: any }) {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        width: 240,
        background: "#0D0D0D",
        borderRight: "1px solid rgba(212,175,55,0.1)",
        display: "flex",
        flexDirection: "column",
        zIndex: 50,
        overflowY: "auto",
      }}
    >
      {/* Brand */}
      <div style={{ padding: "24px 20px", borderBottom: "1px solid rgba(212,175,55,0.08)" }}>
        <p style={{ fontFamily: "var(--font-headline)", fontSize: 18, color: "var(--gold)", letterSpacing: "0.08em", lineHeight: 1 }}>
          LUCKY MONEY
        </p>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 10, color: "var(--silver)", letterSpacing: "0.3em", textTransform: "uppercase", marginTop: 2 }}>
          HQ
        </p>
      </div>

      {/* Nav links */}
      <div style={{ flex: 1, padding: "12px 8px" }}>
        {NAV_ITEMS.map((item) => {
          const isActive = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 12px",
                borderRadius: 6,
                marginBottom: 2,
                background: isActive ? "rgba(212,175,55,0.1)" : "transparent",
                color: isActive ? "var(--gold)" : "var(--silver)",
                fontSize: 13,
                textDecoration: "none",
                fontWeight: isActive ? 600 : 400,
              }}
            >
              <span style={{ fontSize: 14, opacity: 0.8 }}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* User */}
      <div style={{ padding: "16px 20px", borderTop: "1px solid rgba(212,175,55,0.08)" }}>
        <p style={{ color: "var(--silver)", fontSize: 12, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {admin?.displayName ?? admin?.email ?? "Admin"}
        </p>
        <Link href="/" style={{ color: "rgba(150,150,150,0.5)", fontSize: 11, textDecoration: "none" }}>← View Site</Link>
      </div>
    </nav>
  );
}
