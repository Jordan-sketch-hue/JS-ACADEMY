import Link from "next/link";

const FEATURED_ARTISTS = [
  {
    name: "Turbulence",
    relationship: "Recording Collaborator",
    slug: "turbulence",
    note: "The Time Is Now · 2023",
  },
];

export function ArtistsTeaser() {
  return (
    <section className="py-24 px-6 border-b border-border"
      style={{ background: "linear-gradient(to bottom, #090909 0%, #0d0a04 100%)" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
          Voices of the Label
        </div>
        <h2 className="display text-5xl md:text-7xl text-warm-ivory mb-16">
          THE ARTISTS.<br />
          <span className="text-record-gold">THE VOICES.</span><br />
          THE CULTURE.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {FEATURED_ARTISTS.map((a) => (
            <Link
              key={a.slug}
              href={`/artists/${a.slug}`}
              className="group block border border-border hover:border-record-gold/50 transition-colors p-6"
              style={{ background: "#0f0f0f" }}
            >
              {/* Portrait placeholder */}
              <div
                className="aspect-[3/4] mb-6 flex items-center justify-center rounded-sm relative overflow-hidden"
                style={{ background: "#111" }}
              >
                <div className="text-center">
                  <div className="display text-6xl text-muted/30 group-hover:text-record-gold/30 transition-colors">
                    {a.name[0]}
                  </div>
                  <div className="text-[9px] tracking-[0.3em] text-muted/40 uppercase font-body mt-2">
                    Portrait pending
                  </div>
                </div>
                <div className="absolute bottom-3 left-3 cat-number">{a.relationship}</div>
              </div>

              <div className="display text-2xl text-warm-ivory group-hover:text-record-gold transition-colors mb-1">
                {a.name}
              </div>
              <div className="text-xs text-muted font-body">{a.note}</div>
            </Link>
          ))}

          {/* More voices */}
          <div
            className="border border-dashed border-border p-6 flex flex-col items-center justify-center min-h-[300px]"
            style={{ background: "#0a0a0a" }}
          >
            <div className="display text-sm text-muted/50 tracking-widest text-center">
              MORE VOICES<br />AWAITING
            </div>
          </div>
        </div>

        <Link
          href="/artists"
          className="display text-sm tracking-widest text-muted hover:text-record-gold transition-colors inline-flex items-center gap-2"
        >
          MEET ALL ARTISTS ↗
        </Link>
      </div>
    </section>
  );
}
