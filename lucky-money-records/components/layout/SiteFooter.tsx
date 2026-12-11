import Link from "next/link";

const FOOTER_LINKS = {
  Music: [
    { label: "Discography", href: "/music" },
    { label: "Beat Store", href: "/beats" },
    { label: "Beat Licensing Terms", href: "/beat-licensing-terms" },
  ],
  Studio: [
    { label: "Services", href: "/studio" },
    { label: "Book a Session", href: "/book" },
    { label: "Artist Development", href: "/studio#artist-development" },
    { label: "Booking Policy", href: "/booking-policy" },
  ],
  Label: [
    { label: "Lucky Money Records", href: "/label" },
    { label: "About Cash", href: "/about" },
    { label: "Press Kit (EPK)", href: "/epk" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

export function SiteFooter() {
  return (
    <footer
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(212,175,55,0.15)",
        padding: "64px 24px 32px",
        fontFamily: "var(--font-body)",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        {/* Top */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand col */}
          <div style={{ gridColumn: "span 1" }}>
            <div
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: 28,
                color: "var(--gold)",
                letterSpacing: "0.08em",
                lineHeight: 1,
                marginBottom: 8,
              }}
            >
              LUCKY MONEY
            </div>
            <div
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: 14,
                color: "var(--silver)",
                letterSpacing: "0.3em",
                marginBottom: 20,
              }}
            >
              RECORDS
            </div>
            <p style={{ color: "var(--silver)", fontSize: 13, lineHeight: 1.7, maxWidth: 220 }}>
              Independent sound. Jamaican roots. Global ambition.
            </p>
            <p style={{ color: "var(--silver)", fontSize: 12, marginTop: 12, fontStyle: "italic" }}>
              🇯🇲 Made in Jamaica
            </p>
          </div>

          {/* Nav cols */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontWeight: 600,
                  fontSize: 11,
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--gold)",
                  marginBottom: 16,
                }}
              >
                {section}
              </p>
              <ul style={{ listStyle: "none" }}>
                {links.map((l) => (
                  <li key={l.href} style={{ marginBottom: 10 }}>
                    <Link
                      href={l.href}
                      style={{ color: "var(--silver)", fontSize: 13, transition: "color 0.2s" }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid rgba(150,150,150,0.15)",
            paddingTop: 24,
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ color: "#666", fontSize: 12 }}>
            © 2026 Lucky Money Records. All rights reserved.
          </p>
          <p style={{ color: "#666", fontSize: 12 }}>
            Built by{" "}
            <a
              href="https://jsupremetech.online"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#666" }}
            >
              J Supreme Tech
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
