import Link from "next/link";
import { Play } from "lucide-react";

export function VideosTeaser() {
  return (
    <section className="py-24 px-6 border-b border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
          Music Videos
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <h2 className="display text-5xl md:text-6xl text-warm-ivory">
            SHEARER DON<br />VISUALS.
          </h2>
          <Link
            href="/videos"
            className="display text-sm tracking-widest text-muted hover:text-record-gold transition-colors"
          >
            VIEW ALL VIDEOS ↗
          </Link>
        </div>

        {/* Featured video placeholder */}
        <div
          className="relative aspect-video rounded-sm overflow-hidden mb-6 group cursor-pointer"
          style={{ background: "#111", border: "1px solid #2a2a2a" }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
              style={{ background: "rgba(226,185,46,0.1)", border: "1px solid rgba(226,185,46,0.4)" }}
            >
              <Play className="text-record-gold ml-1" size={24} />
            </div>
            <div className="text-center">
              <div className="display text-2xl text-warm-ivory">THE TIME IS NOW</div>
              <div className="cat-number mt-1">Turbulence · Official Music Video</div>
            </div>
          </div>
          <div className="absolute bottom-4 right-4 cat-number">Official video pending — link to be confirmed</div>
        </div>

        {/* Thumbnail row */}
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="aspect-video rounded-sm flex items-center justify-center"
              style={{ background: "#0d0d0d", border: "1px dashed #222" }}
            >
              <Play className="text-muted/30" size={16} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
