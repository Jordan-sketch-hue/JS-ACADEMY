import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Artists — Shearer Don Records",
  description: "Meet the voices behind the music. The Shearer Don Records artist roster.",
};

const ARTISTS = [
  {
    slug: "turbulence",
    name: "Turbulence",
    role: "Recording Collaborator",
    genre: "Reggae",
    nationality: "Jamaican",
    bio: "Veteran reggae vocalist known for conscious, roots-driven music.",
    catalogue: ["SDR-0001"],
  },
];

export default function ArtistsPage() {
  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <div className="tricolour-rule mb-8" aria-hidden><span /><span /><span /></div>
          <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
            Shearer Don Records
          </div>
          <h1 className="display text-6xl md:text-8xl text-warm-ivory mb-6">
            THE VOICES.<br />THE CULTURE.
          </h1>
          <p className="text-muted font-body max-w-xl">
            Every artist carries a story. Every collaboration carries a purpose.
            Meet the voices behind the Shearer Don Records catalogue.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTISTS.map((artist) => (
            <Link key={artist.slug} href={`/artists/${artist.slug}`} className="group block">
              <div
                className="aspect-[3/4] relative mb-4 rounded-sm overflow-hidden"
                style={{ background: "#111", border: "1px solid #2a2a2a" }}
              >
                {/* Portrait placeholder */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-full mb-4" style={{ background: "#1a1a1a", border: "1px solid #333" }} />
                  <div className="display text-xs tracking-widest text-muted">ARTIST PHOTO</div>
                </div>
                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5"
                  style={{ background: "linear-gradient(to top, rgba(9,9,9,0.9) 0%, transparent 60%)" }}
                >
                  <div className="display text-xs tracking-widest text-record-gold">VIEW PROFILE ↗</div>
                </div>
              </div>
              <div className="display text-xl text-warm-ivory group-hover:text-record-gold transition-colors">
                {artist.name.toUpperCase()}
              </div>
              <div className="text-xs text-muted font-body">{artist.role} · {artist.nationality} {artist.genre}</div>
            </Link>
          ))}

          {/* Placeholder slots */}
          {[1, 2].map((n) => (
            <div
              key={n}
              className="group block"
              style={{ opacity: 0.3 }}
            >
              <div
                className="aspect-[3/4] relative mb-4 rounded-sm overflow-hidden flex items-center justify-center"
                style={{ background: "#0d0d0d", border: "1px dashed #2a2a2a" }}
              >
                <div className="display text-xs tracking-widest text-muted/40">COMING SOON</div>
              </div>
              <div className="display text-xl text-muted/40">— — —</div>
              <div className="text-xs text-muted/40 font-body">Artist · To Be Announced</div>
            </div>
          ))}
        </div>

        <div className="mt-24 py-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="display text-2xl text-warm-ivory mb-2">WANT TO COLLABORATE?</div>
            <p className="text-xs text-muted font-body">We&apos;re building something real. If you create with intention, reach out.</p>
          </div>
          <Link
            href="/work-with-us"
            className="display text-xs tracking-widest px-8 py-3 border border-record-gold text-record-gold hover:bg-record-gold hover:text-vinyl-black transition-colors"
          >
            WORK WITH US ↗
          </Link>
        </div>
      </div>
    </div>
  );
}
