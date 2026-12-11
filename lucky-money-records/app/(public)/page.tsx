import Link from "next/link";
import { getPublishedBeats, getPublishedReleases, getPublishedServices } from "@/lib/db/queries";

export const dynamic = 'force-dynamic';


export default async function HomePage() {
  const [beats, releases, services] = await Promise.all([
    getPublishedBeats(6).catch(() => []),
    getPublishedReleases(4).catch(() => []),
    getPublishedServices().catch(() => []),
  ]);

  return (
    <>
      {/* ── HERO ─────────────────────────────────── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          background: "radial-gradient(ellipse at 60% 40%, #1a1400 0%, #080808 60%)",
        }}
      >
        {/* Background grid */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div style={{ textAlign: "center", zIndex: 1, padding: "120px 24px 80px" }}>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: 11,
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: 24,
            }}
          >
            Omar "Cash" Upstate · Lucky Money Records
          </p>
          <h1
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(64px, 12vw, 140px)",
              color: "var(--platinum)",
              letterSpacing: "0.04em",
              lineHeight: 0.9,
              marginBottom: 8,
            }}
          >
            LUCKY
          </h1>
          <h1
            style={{
              fontFamily: "var(--font-headline)",
              fontSize: "clamp(64px, 12vw, 140px)",
              color: "var(--gold)",
              letterSpacing: "0.04em",
              lineHeight: 0.9,
              marginBottom: 32,
            }}
          >
            MONEY
          </h1>
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(16px, 2vw, 20px)",
              color: "var(--silver)",
              maxWidth: 480,
              margin: "0 auto 48px",
              lineHeight: 1.6,
            }}
          >
            Independent label. Jamaican roots. World-class sound. Book your session, license a beat, or discover the roster.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/beats"
              style={{
                background: "var(--gold)",
                color: "#080808",
                padding: "14px 32px",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: 2,
              }}
            >
              Browse Beats
            </Link>
            <Link
              href="/book"
              style={{
                border: "1px solid var(--gold)",
                color: "var(--gold)",
                padding: "14px 32px",
                fontFamily: "var(--font-body)",
                fontWeight: 600,
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: 2,
              }}
            >
              Book Studio
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: 0.5,
          }}
        >
          <div
            style={{
              width: 1,
              height: 48,
              background: "linear-gradient(to bottom, var(--gold), transparent)",
            }}
          />
        </div>
      </section>

      {/* ── FEATURED RELEASES ────────────────────── */}
      {releases.length > 0 && (
        <section style={{ padding: "96px 24px", background: "var(--carbon)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <SectionHeader label="Discography" title="Latest Releases" href="/music" />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: 24,
              }}
            >
              {releases.map((r: any) => (
                <Link key={r.id} href={`/music/${r.slug}`} style={{ textDecoration: "none" }}>
                  <div
                    style={{
                      background: "var(--graphite)",
                      borderRadius: 4,
                      overflow: "hidden",
                      border: "1px solid rgba(212,175,55,0.08)",
                      transition: "border-color 0.2s",
                    }}
                  >
                    <div
                      style={{
                        aspectRatio: "1",
                        background: r.coverArtUrl
                          ? `url(${r.coverArtUrl}) center/cover`
                          : "linear-gradient(135deg, #1B1B1B, #111)",
                      }}
                    />
                    <div style={{ padding: "16px" }}>
                      <p style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 14 }}>{r.title}</p>
                      <p style={{ color: "var(--silver)", fontSize: 12, marginTop: 4 }}>
                        {r.releaseType} · {r.releaseDate ? new Date(r.releaseDate).getFullYear() : ""}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BEAT STORE PREVIEW ───────────────────── */}
      {beats.length > 0 && (
        <section style={{ padding: "96px 24px", background: "var(--obsidian)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <SectionHeader label="Beat Store" title="Fresh Instrumentals" href="/beats" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {beats.map((beat: any) => (
                <BeatCard key={beat.id} beat={beat} />
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <Link
                href="/beats"
                style={{
                  border: "1px solid rgba(212,175,55,0.4)",
                  color: "var(--gold)",
                  padding: "12px 32px",
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  borderRadius: 2,
                }}
              >
                View All Beats
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── STUDIO SERVICES ──────────────────────── */}
      <section style={{ padding: "96px 24px", background: "var(--carbon)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <SectionHeader label="Recording Studio" title="World-Class Services" href="/studio" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {services.length > 0
              ? services.slice(0, 4).map((s: any) => (
                  <ServiceCard key={s.id} service={s} />
                ))
              : DEFAULT_SERVICES.map((s) => <ServiceCard key={s.name} service={s} />)}
          </div>
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link
              href="/book"
              style={{
                background: "var(--gold)",
                color: "#080808",
                padding: "14px 32px",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: 2,
              }}
            >
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT / LABEL ────────────────────────── */}
      <section
        style={{
          padding: "96px 24px",
          background: "radial-gradient(ellipse at 30% 50%, #1a1400 0%, #080808 60%)",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 11,
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "var(--gold)",
                marginBottom: 16,
              }}
            >
              The Label
            </p>
            <h2
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: "clamp(40px, 5vw, 72px)",
                color: "var(--platinum)",
                letterSpacing: "0.04em",
                lineHeight: 1,
                marginBottom: 24,
              }}
            >
              LUCKY MONEY RECORDS
            </h2>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 16,
                color: "var(--silver)",
                lineHeight: 1.8,
                marginBottom: 32,
                maxWidth: 480,
              }}
            >
              Founded by Omar "Cash" Upstate, Lucky Money Records is an independent label built on authentic Jamaican sound — fusing dancehall, afrobeats, and trap into something entirely its own.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link
                href="/about"
                style={{
                  color: "var(--gold)",
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  borderBottom: "1px solid var(--gold)",
                  paddingBottom: 2,
                }}
              >
                About Cash →
              </Link>
              <Link
                href="/epk"
                style={{
                  color: "var(--silver)",
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                Download EPK →
              </Link>
            </div>
          </div>
          <div
            style={{
              aspectRatio: "4/5",
              background: "linear-gradient(135deg, #1B1B1B 0%, #111 100%)",
              borderRadius: 4,
              border: "1px solid rgba(212,175,55,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-headline)",
                fontSize: 48,
                color: "rgba(212,175,55,0.15)",
                textAlign: "center",
                letterSpacing: "0.1em",
              }}
            >
              CASH<br />UPSTATE
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ──────────────────────────── */}
      <section
        style={{
          padding: "80px 24px",
          background: "var(--graphite)",
          borderTop: "1px solid rgba(212,175,55,0.1)",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 11,
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: 16,
          }}
        >
          Get In Touch
        </p>
        <h2
          style={{
            fontFamily: "var(--font-headline)",
            fontSize: "clamp(36px, 5vw, 64px)",
            color: "var(--platinum)",
            letterSpacing: "0.04em",
            marginBottom: 24,
          }}
        >
          LET'S CREATE SOMETHING
        </h2>
        <p style={{ color: "var(--silver)", fontSize: 16, marginBottom: 40, maxWidth: 480, margin: "0 auto 40px" }}>
          Whether you're an artist looking to record, a label seeking licensing, or a fan wanting to connect — the door is open.
        </p>
        <Link
          href="/contact"
          style={{
            border: "1px solid var(--gold)",
            color: "var(--gold)",
            padding: "14px 40px",
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            fontSize: 13,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            borderRadius: 2,
          }}
        >
          Contact Us
        </Link>
      </section>
    </>
  );
}

function SectionHeader({ label, title, href }: { label: string; title: string; href: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40 }}>
      <div>
        <p
          style={{
            fontFamily: "var(--font-body)",
            fontSize: 11,
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: 8,
          }}
        >
          {label}
        </p>
        <h2
          style={{
            fontFamily: "var(--font-headline)",
            fontSize: "clamp(32px, 4vw, 56px)",
            color: "var(--platinum)",
            letterSpacing: "0.04em",
            lineHeight: 1,
          }}
        >
          {title}
        </h2>
      </div>
      <Link
        href={href}
        style={{
          color: "var(--gold)",
          fontFamily: "var(--font-body)",
          fontSize: 12,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          textDecoration: "none",
          borderBottom: "1px solid rgba(212,175,55,0.3)",
          paddingBottom: 2,
          whiteSpace: "nowrap",
        }}
      >
        View All →
      </Link>
    </div>
  );
}

function BeatCard({ beat }: { beat: any }) {
  return (
    <div
      style={{
        background: "var(--graphite)",
        borderRadius: 4,
        border: "1px solid rgba(212,175,55,0.08)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          aspectRatio: "1",
          background: beat.coverArtUrl
            ? `url(${beat.coverArtUrl}) center/cover`
            : "linear-gradient(135deg, #1B1B1B, #111)",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Link
          href={`/beats/${beat.slug}`}
          style={{
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "rgba(212,175,55,0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#080808",
          }}
          aria-label={`Play ${beat.title}`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4 3l10 5-10 5V3z" />
          </svg>
        </Link>
      </div>
      <div style={{ padding: "12px 16px 16px" }}>
        <Link href={`/beats/${beat.slug}`} style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 13, textDecoration: "none" }}>
          {beat.title}
        </Link>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
          <span style={{ color: "var(--silver)", fontSize: 11 }}>
            {beat.bpm ? `${beat.bpm} BPM` : ""}
            {beat.bpm && beat.keySignature ? " · " : ""}
            {beat.keySignature ?? ""}
          </span>
          <span style={{ color: "var(--gold)", fontSize: 12, fontWeight: 600 }}>
            ${Number(beat.priceUsd).toFixed(0)}
          </span>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ service }: { service: any }) {
  return (
    <div
      style={{
        background: "var(--obsidian)",
        borderRadius: 4,
        padding: "32px 24px",
        border: "1px solid rgba(212,175,55,0.08)",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          background: "rgba(212,175,55,0.1)",
          borderRadius: 4,
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ color: "var(--gold)", fontSize: 18 }}>{service.icon ?? "🎙"}</span>
      </div>
      <h3 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 15, marginBottom: 8 }}>
        {service.name}
      </h3>
      <p style={{ color: "var(--silver)", fontSize: 13, lineHeight: 1.6 }}>
        {service.shortDescription ?? service.description ?? "Professional studio service tailored to your vision."}
      </p>
      {service.baseRateUsd && (
        <p style={{ color: "var(--gold)", fontSize: 13, fontWeight: 600, marginTop: 16 }}>
          From ${Number(service.baseRateUsd).toFixed(0)}/hr
        </p>
      )}
    </div>
  );
}

const DEFAULT_SERVICES = [
  { name: "Recording Sessions", shortDescription: "World-class recording environment with top-tier microphones and outboard gear.", icon: "🎙", baseRateUsd: 150 },
  { name: "Mixing & Mastering", shortDescription: "Professional post-production that makes your music radio-ready.", icon: "🎚", baseRateUsd: 200 },
  { name: "Beat Production", shortDescription: "Custom instrumentals crafted to your style and energy.", icon: "🥁", baseRateUsd: 300 },
  { name: "Artist Development", shortDescription: "Branding, coaching, and guidance from industry professionals.", icon: "⭐", baseRateUsd: null },
];
