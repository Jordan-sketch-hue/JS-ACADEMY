import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Official Music Catalogue",
  description: "Explore the complete Shearer Don Records music catalogue — singles, riddims and projects.",
};

// Placeholder data until DB is wired
const RELEASES = [
  {
    id: "1",
    slug: "the-time-is-now",
    title: "The Time Is Now",
    artist: "Turbulence",
    type: "Single",
    year: "2023",
    catalogueNumber: "SDR-0001",
  },
];

export default function MusicPage() {
  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <div className="tricolour-rule mb-8" aria-hidden><span /><span /><span /></div>
          <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
            Shearer Don Records
          </div>
          <h1 className="display text-6xl md:text-8xl text-warm-ivory mb-6">
            THE RECORD<br />ARCHIVE.
          </h1>
          <p className="text-muted font-body max-w-xl">
            Every release. Every voice. Every story. The complete Shearer Don Records music catalogue.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-3 mb-12">
          {["All", "Singles", "Riddims", "Projects", "EPs", "Albums"].map((f) => (
            <button
              key={f}
              className={`text-xs tracking-[0.2em] uppercase font-body font-semibold px-4 py-2 border transition-colors ${
                f === "All"
                  ? "border-record-gold text-record-gold"
                  : "border-border text-muted hover:border-muted hover:text-warm-ivory"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {RELEASES.map((r) => (
            <Link key={r.id} href={`/music/${r.slug}`} className="group block">
              <div
                className="aspect-square relative mb-3 rounded-sm overflow-hidden"
                style={{ background: "#111", border: "1px solid #2a2a2a" }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-28 h-28 rounded-full vinyl-spin flex items-center justify-center group-hover:opacity-100 opacity-70 transition-opacity"
                    style={{ background: "radial-gradient(circle, #1a1a1a 0%, #090909 100%)", border: "1px solid #333" }}
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#E2B92E" }}>
                      <div className="w-3 h-3 rounded-full bg-vinyl-black" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 cat-number">{r.catalogueNumber}</div>
              </div>
              <div className="display text-sm text-warm-ivory group-hover:text-record-gold transition-colors truncate">
                {r.title}
              </div>
              <div className="text-xs text-muted font-body">{r.artist} · {r.type} · {r.year}</div>
            </Link>
          ))}
        </div>

        {RELEASES.length === 0 && (
          <div className="text-center py-24">
            <div className="display text-3xl text-muted/40 mb-4">CATALOGUE BEING BUILT</div>
            <p className="text-xs text-muted/40 font-body">Releases will appear here once verified.</p>
          </div>
        )}
      </div>
    </div>
  );
}
