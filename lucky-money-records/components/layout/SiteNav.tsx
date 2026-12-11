"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Music", href: "/music" },
  { label: "Beats", href: "/beats" },
  { label: "Studio", href: "/studio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.3s, border-color 0.3s",
        background: scrolled ? "rgba(8,8,8,0.96)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(212,175,55,0.15)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
      }}
    >
      <nav
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-headline)",
            fontSize: 22,
            letterSpacing: "0.1em",
            color: "var(--gold)",
            lineHeight: 1,
          }}
        >
          LUCKY MONEY
          <span style={{ display: "block", fontSize: 11, color: "var(--silver)", letterSpacing: "0.3em", fontFamily: "var(--font-body)", fontWeight: 500, marginTop: 2 }}>
            RECORDS
          </span>
        </Link>

        {/* Desktop nav */}
        <div
          style={{ display: "flex", gap: 32, alignItems: "center" }}
          className="hidden-mobile"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 500,
                fontSize: 13,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: pathname === link.href ? "var(--gold)" : "var(--silver)",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "10px 20px",
              border: "1px solid var(--gold)",
              color: "var(--gold)",
              transition: "background 0.2s, color 0.2s",
            }}
          >
            Book a Session
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--white)", padding: 4 }}
          aria-label="Toggle menu"
          className="show-mobile"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "rgba(8,8,8,0.98)",
            borderTop: "1px solid rgba(212,175,55,0.2)",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: 24,
                letterSpacing: "0.08em",
                color: pathname === link.href ? "var(--gold)" : "var(--white)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            style={{
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              fontSize: 13,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "14px 24px",
              background: "var(--gold)",
              color: "var(--black)",
              textAlign: "center",
              marginTop: 8,
            }}
          >
            Book a Session
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .show-mobile { display: none; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } }
      `}</style>
    </header>
  );
}
