import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink, ArrowLeft } from "lucide-react";

// Static placeholder until DB is ready
const RELEASES: Record<string, {
  title: string;
  artist: string;
  releaseDate: string;
  releaseType: string;
  catalogueNumber: string;
  description: string;
  riddim?: string;
  isrcCode?: string;
  streamingLinks: Array<{ platform: string; url: string }>;
}> = {
  "the-time-is-now": {
    title: "The Time Is Now",
    artist: "Turbulence",
    releaseDate: "August 18, 2023",
    releaseType: "Single",
    catalogueNumber: "SDR-0001",
    description:
      "A reggae release centred on empowerment and taking action in the present. Music video coverage by World A Reggae, January 15, 2025.",
    streamingLinks: [
      // Official streaming links to be confirmed
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const release = RELEASES[slug];
  if (!release) return { title: "Record Not Found" };
  return {
    title: `${release.title} — ${release.artist}`,
    description: release.description,
  };
}

export default async function ReleasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const release = RELEASES[slug];
  if (!release) notFound();

  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/music"
          className="inline-flex items-center gap-2 text-xs text-muted hover:text-warm-ivory transition-colors font-body mb-12"
        >
          <ArrowLeft size={14} />
          Back to Music
        </Link>

        <div className="tricolour-rule mb-10" aria-hidden><span /><span /><span /></div>
        <div className="cat-number mb-2">Shearer Don Records / Record Archive</div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Artwork */}
          <div>
            <div
              className="aspect-square relative rounded-sm overflow-hidden mb-4"
              style={{ background: "#111", border: "1px solid #2a2a2a" }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-48 h-48 rounded-full vinyl-spin flex items-center justify-center"
                  style={{ background: "radial-gradient(circle, #1a1a1a 0%, #090909 100%)", border: "1px solid #333" }}
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#E2B92E" }}>
                    <div className="w-5 h-5 rounded-full bg-vinyl-black" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-3 left-3 cat-number">{release.catalogueNumber}</div>
            </div>

            {/* Streaming links */}
            <div>
              <div className="text-[10px] tracking-[0.3em] text-muted uppercase font-body mb-3">
                Stream / Download
              </div>
              {release.streamingLinks.length > 0 ? (
                <div className="flex flex-col gap-2">
                  {release.streamingLinks.map((l) => (
                    <a
                      key={l.platform}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-4 py-2 border border-border hover:border-record-gold hover:text-record-gold text-muted text-sm font-body transition-colors"
                      style={{ background: "#0d0d0d" }}
                    >
                      <span>{l.platform}</span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-muted/50 font-body">
                  Official streaming links to be confirmed.
                </div>
              )}
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 className="display leading-none mb-2" style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}>
              <span className="text-warm-ivory">{release.title.toUpperCase()}.</span>
            </h1>
            <div className="display text-3xl text-record-gold mb-8">{release.artist.toUpperCase()}</div>

            <p className="text-muted font-body text-sm leading-relaxed mb-10">{release.description}</p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div>
                <div className="cat-number mb-1">Release Date</div>
                <div className="text-warm-ivory text-sm font-body">{release.releaseDate}</div>
              </div>
              <div>
                <div className="cat-number mb-1">Release Type</div>
                <div className="text-warm-ivory text-sm font-body">{release.releaseType}</div>
              </div>
              <div>
                <div className="cat-number mb-1">Record Label</div>
                <div className="text-warm-ivory text-sm font-body">Shearer Don Records</div>
              </div>
              <div>
                <div className="cat-number mb-1">Catalogue</div>
                <div className="text-warm-ivory text-sm font-mono">{release.catalogueNumber}</div>
              </div>
              {release.isrcCode && (
                <div>
                  <div className="cat-number mb-1">ISRC</div>
                  <div className="text-warm-ivory text-sm font-mono">{release.isrcCode}</div>
                </div>
              )}
            </div>

            {/* Artist link */}
            <Link
              href="/artists/turbulence"
              className="display text-xs tracking-widest px-6 py-3 border border-border text-muted hover:border-record-gold hover:text-record-gold transition-colors inline-block"
            >
              VIEW ARTIST PROFILE ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
