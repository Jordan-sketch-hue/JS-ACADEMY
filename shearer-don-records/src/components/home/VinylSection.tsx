import Link from "next/link";

const PLACEHOLDER_RELEASES = [
  { id: 1, title: "THE TIME IS NOW", artist: "Turbulence", type: "Single", year: "2023", slug: "the-time-is-now" },
];

export function VinylSection() {
  return (
    <section className="py-24 px-6 border-b border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
              The Record Collection
            </div>
            <h2 className="display text-5xl md:text-6xl text-warm-ivory">
              EVERY RECORD<br />TELLS A STORY.
            </h2>
          </div>
          <div className="flex gap-4 flex-wrap">
            {["Singles", "Riddims", "Projects"].map((cat) => (
              <button
                key={cat}
                className="text-xs tracking-[0.2em] uppercase font-body font-semibold px-4 py-2 border border-border text-muted hover:border-record-gold hover:text-record-gold transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Release grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {PLACEHOLDER_RELEASES.map((r) => (
            <Link
              key={r.id}
              href={`/music/${r.slug}`}
              className="group block"
            >
              <div
                className="aspect-square relative mb-3 overflow-hidden rounded-sm"
                style={{ background: "#111", border: "1px solid #2a2a2a" }}
              >
                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <div
                    className="w-24 h-24 rounded-full vinyl-spin flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity"
                    style={{ background: "radial-gradient(circle, #1a1a1a 0%, #090909 100%)", border: "1px solid #333" }}
                  >
                    <div className="w-8 h-8 rounded-full" style={{ background: "#E2B92E" }}>
                      <div className="w-2 h-2 rounded-full bg-vinyl-black mx-auto mt-3" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 cat-number">SDR-0001</div>
              </div>
              <div className="display text-sm text-warm-ivory group-hover:text-record-gold transition-colors truncate">
                {r.title}
              </div>
              <div className="text-xs text-muted font-body">{r.artist} · {r.year}</div>
            </Link>
          ))}

          {/* More coming placeholders */}
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={`ph-${i}`}
              className="aspect-square rounded-sm flex items-center justify-center"
              style={{ background: "#0d0d0d", border: "1px dashed #2a2a2a" }}
            >
              <div className="text-center">
                <div className="text-[9px] tracking-[0.3em] text-muted/50 uppercase font-body">Coming</div>
                <div className="text-[9px] tracking-[0.3em] text-muted/50 uppercase font-body">Soon</div>
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/music"
          className="display text-sm tracking-widest text-muted hover:text-record-gold transition-colors inline-flex items-center gap-2"
        >
          VIEW FULL CATALOGUE ↗
        </Link>
      </div>
    </section>
  );
}
