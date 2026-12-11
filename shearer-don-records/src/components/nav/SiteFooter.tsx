import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/music", label: "Music" },
  { href: "/artists", label: "Artists" },
  { href: "/productions", label: "Productions" },
  { href: "/videos", label: "Videos" },
  { href: "/label", label: "The Label" },
  { href: "/work-with-us", label: "Work With Us" },
  { href: "/submissions", label: "Artist Submissions" },
  { href: "/licensing", label: "Licensing" },
  { href: "/press", label: "Press & Media" },
  { href: "/contact", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="tricolour-rule" aria-hidden>
        <span /><span /><span />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="display text-5xl text-warm-ivory leading-none mb-1">SHEARER DON</div>
            <div className="text-[9px] tracking-[0.5em] text-muted uppercase font-body mb-6">R E C O R D S</div>
            <p className="text-muted text-sm leading-relaxed">
              Independent Jamaican record label.<br />
              Rooted in culture. Driven by sound.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <div className="text-[10px] tracking-[0.3em] text-muted uppercase font-body mb-4">Navigate</div>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4">
              {FOOTER_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-xs text-muted hover:text-warm-ivory transition-colors font-body"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <div className="text-[10px] tracking-[0.3em] text-muted uppercase font-body mb-4">Connect</div>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.instagram.com/shearerdonrecord"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted hover:text-record-gold transition-colors font-body"
              >
                @shearerdonrecord
              </a>
            </div>
            <div className="mt-8">
              <div className="text-[10px] tracking-[0.3em] text-muted uppercase font-body mb-3">Stay Connected</div>
              <Link
                href="/subscribe"
                className="text-xs tracking-[0.15em] uppercase font-semibold font-body px-4 py-2 border border-muted text-muted hover:border-record-gold hover:text-record-gold transition-all inline-block"
              >
                Subscribe
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-muted font-body">
            © {new Date().getFullYear()} Shearer Don Records. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-muted hover:text-warm-ivory transition-colors font-body">Privacy</Link>
            <Link href="/terms" className="text-xs text-muted hover:text-warm-ivory transition-colors font-body">Terms</Link>
            <Link href="/copyright" className="text-xs text-muted hover:text-warm-ivory transition-colors font-body">Copyright</Link>
          </div>
          <p className="text-xs text-muted font-body" style={{ color: "#444" }}>
            jsupremetech.online
          </p>
        </div>
      </div>
    </footer>
  );
}
