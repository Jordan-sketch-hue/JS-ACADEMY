import Link from "next/link";

export function FinalCTA() {
  return (
    <section className="py-32 px-6 relative overflow-hidden text-center">
      {/* Spinning vinyl backdrop */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full vinyl-spin opacity-5 pointer-events-none"
        style={{
          background: `radial-gradient(circle, #E2B92E 0%, #090909 60%)`,
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="display text-4xl md:text-5xl text-muted/60 mb-2">SHEARER DON RECORDS</div>

        <h2 className="display leading-none mb-4" style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}>
          <span className="text-warm-ivory">GOOD MUSIC.</span>
        </h2>
        <h2 className="display leading-none mb-4" style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}>
          <span className="text-record-gold">REAL CULTURE.</span>
        </h2>
        <h2 className="display leading-none mb-12" style={{ fontSize: "clamp(3rem, 10vw, 9rem)" }}>
          <span className="text-deep-green">NO BORDERS.</span>
        </h2>

        <p className="text-muted text-sm font-body mb-10">
          Discover the records. Connect with the label.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/music"
            className="display text-sm tracking-widest px-8 py-4 bg-record-gold text-vinyl-black hover:bg-warm-ivory transition-colors"
          >
            FIND YOUR SOUND
          </Link>
          <Link
            href="/work-with-us"
            className="display text-sm tracking-widest px-8 py-4 border border-warm-ivory/40 text-warm-ivory hover:border-record-gold hover:text-record-gold transition-colors"
          >
            LET'S WORK TOGETHER
          </Link>
        </div>
      </div>

      <div className="tricolour-rule mt-16" aria-hidden>
        <span /><span /><span />
      </div>
    </section>
  );
}
