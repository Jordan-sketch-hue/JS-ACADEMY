import Link from "next/link";

export function FeaturedRecord() {
  return (
    <section className="py-24 px-6 border-b border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-12">
          From The Catalogue / Featured Record
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Artwork placeholder */}
          <div className="relative aspect-square max-w-sm w-full mx-auto md:mx-0">
            <div
              className="absolute inset-0 rounded-sm flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #111 100%)", border: "1px solid #2a2a2a" }}
            >
              {/* Spinning vinyl in artwork */}
              <div
                className="w-48 h-48 rounded-full vinyl-spin flex items-center justify-center"
                style={{ background: "radial-gradient(circle, #1a1a1a 0%, #090909 100%)", border: "1px solid #333" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: "#E2B92E" }}
                >
                  <div className="w-3 h-3 rounded-full bg-vinyl-black" />
                </div>
              </div>
            </div>
            {/* Catalogue number overlay */}
            <div className="absolute bottom-3 left-3 cat-number">SDR-0001</div>
          </div>

          {/* Details */}
          <div>
            <div className="cat-number mb-4">Single · 2023</div>
            <h2 className="display text-6xl md:text-7xl text-warm-ivory leading-none mb-2">
              THE TIME IS NOW
            </h2>
            <div className="display text-2xl text-record-gold mb-6">TURBULENCE</div>

            <div className="text-muted text-sm font-body leading-relaxed mb-8 max-w-md">
              A reggae release centred on empowerment and taking action in the present.
              Released August 18, 2023 on Shearer Don Records. Music video coverage by World A Reggae.
            </div>

            <div className="flex flex-col gap-3 mb-8">
              <div className="flex gap-8">
                <div>
                  <div className="cat-number mb-1">Release Date</div>
                  <div className="text-warm-ivory text-sm font-body">August 18, 2023</div>
                </div>
                <div>
                  <div className="cat-number mb-1">Label</div>
                  <div className="text-warm-ivory text-sm font-body">Shearer Don Records</div>
                </div>
                <div>
                  <div className="cat-number mb-1">Type</div>
                  <div className="text-warm-ivory text-sm font-body">Single</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/music/the-time-is-now"
                className="display text-xs tracking-widest px-6 py-3 bg-record-gold text-vinyl-black hover:bg-warm-ivory transition-colors"
              >
                EXPLORE THE RECORD
              </Link>
              <a
                href="https://worldareggae.com"
                target="_blank"
                rel="noopener noreferrer"
                className="display text-xs tracking-widest px-6 py-3 border border-muted text-muted hover:border-warm-ivory hover:text-warm-ivory transition-colors"
              >
                PRESS COVERAGE ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
