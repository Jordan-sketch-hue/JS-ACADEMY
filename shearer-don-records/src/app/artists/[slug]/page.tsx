import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Disc3 } from "lucide-react";

const ARTISTS: Record<string, {
  name: string;
  role: string;
  nationality: string;
  genre: string;
  bio: string;
  releases: Array<{ slug: string; title: string; catalogueNumber: string; year: string; type: string }>;
}> = {
  turbulence: {
    name: "Turbulence",
    role: "Recording Collaborator",
    nationality: "Jamaican",
    genre: "Reggae",
    bio: "Turbulence is a veteran Jamaican reggae vocalist celebrated for his powerful tenor voice and conscious, roots-driven lyricism. Known for songs that speak to spiritual growth, social justice, and cultural pride, Turbulence has been a consistent voice in the reggae world for decades. His collaboration with Shearer Don Records, 'The Time Is Now', is a testament to his enduring commitment to music that matters.",
    releases: [
      {
        slug: "the-time-is-now",
        title: "The Time Is Now",
        catalogueNumber: "SDR-0001",
        year: "2023",
        type: "Single",
      },
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const artist = ARTISTS[slug];
  if (!artist) return { title: "Artist Not Found" };
  return {
    title: `${artist.name} — Shearer Don Records`,
    description: artist.bio.slice(0, 160),
  };
}

export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artist = ARTISTS[slug];
  if (!artist) notFound();

  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/artists"
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-warm-ivory transition-colors font-body mb-12"
        >
          <ArrowLeft size={14} />
          Back to Artists
        </Link>

        <div className="tricolour-rule mb-10" aria-hidden><span /><span /><span /></div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-start">
          {/* Portrait */}
          <div className="md:col-span-2">
            <div
              className="aspect-[3/4] relative rounded-sm overflow-hidden mb-6"
              style={{ background: "#111", border: "1px solid #2a2a2a" }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-full mb-4" style={{ background: "#1a1a1a", border: "1px solid #333" }} />
                <div className="display text-[10px] tracking-widest text-muted/50">ARTIST PHOTO</div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="cat-number mb-1">Nationality</div>
                <div className="text-warm-ivory text-sm font-body">{artist.nationality}</div>
              </div>
              <div>
                <div className="cat-number mb-1">Genre</div>
                <div className="text-warm-ivory text-sm font-body">{artist.genre}</div>
              </div>
              <div>
                <div className="cat-number mb-1">Role</div>
                <div className="text-warm-ivory text-sm font-body">{artist.role}</div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-3">
            <h1 className="display leading-none mb-6" style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}>
              <span className="text-warm-ivory">{artist.name.toUpperCase()}.</span>
            </h1>

            <p className="text-muted font-body text-sm leading-relaxed mb-12">{artist.bio}</p>

            {/* Discography */}
            <div>
              <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-6 flex items-center gap-3">
                <Disc3 size={12} className="text-record-gold" />
                On Shearer Don Records
              </div>
              <div className="space-y-3">
                {artist.releases.map((release) => (
                  <Link
                    key={release.slug}
                    href={`/music/${release.slug}`}
                    className="flex items-center justify-between p-4 border border-border hover:border-record-gold transition-colors group"
                    style={{ background: "#0d0d0d" }}
                  >
                    <div>
                      <div className="display text-sm text-warm-ivory group-hover:text-record-gold transition-colors">
                        {release.title.toUpperCase()}
                      </div>
                      <div className="text-xs text-muted font-body">{release.type} · {release.year}</div>
                    </div>
                    <div className="text-right">
                      <div className="cat-number">{release.catalogueNumber}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
