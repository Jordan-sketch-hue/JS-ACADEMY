import Link from "next/link";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-end px-6 pb-16 md:pb-24 overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 60% 40%, #1a0a0a 0%, #090909 60%)" }}
    >
      {/* Background vinyl grooves */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `repeating-radial-gradient(circle at 70% 30%, transparent 0, transparent 40px, rgba(226,185,46,0.15) 40px, rgba(226,185,46,0.15) 41px)`,
        }}
        aria-hidden
      />

      {/* Oversized vinyl disc — desktop right side */}
      <div
        className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full vinyl-spin opacity-20 hidden lg:block pointer-events-none"
        style={{
          background: `radial-gradient(circle, #1a1a1a 0%, #090909 100%)`,
          boxShadow: `inset 0 0 60px rgba(226,185,46,0.1), 0 0 80px rgba(197,27,36,0.1)`,
        }}
        aria-hidden
      >
        {/* Label */}
        <div className="absolute inset-[220px] rounded-full flex items-center justify-center"
          style={{ background: "#E2B92E" }}>
          <div className="text-center">
            <div className="display text-[8px] text-vinyl-black tracking-widest">SHEARER DON</div>
            <div className="display text-[6px] text-vinyl-black tracking-widest">RECORDS</div>
          </div>
        </div>
        {/* Spindle */}
        <div className="absolute inset-[295px] rounded-full" style={{ background: "#090909" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl">
        <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-8">
          Independent Sound / Jamaican Culture
        </div>

        <h1 className="display leading-none mb-6">
          <span className="block text-warm-ivory" style={{ fontSize: "clamp(4rem, 12vw, 11rem)" }}>
            ROOTED IN
          </span>
          <span className="block text-record-gold" style={{ fontSize: "clamp(4rem, 13vw, 12rem)" }}>
            CULTURE.
          </span>
          <span className="block text-warm-ivory" style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}>
            DRIVEN BY SOUND.
          </span>
        </h1>

        <p className="text-muted text-sm md:text-base font-body mb-10 max-w-lg leading-relaxed">
          Music that carries the culture forward. Discover the records, the artists and the
          productions behind Shearer Don Records.
        </p>

        <div className="flex flex-wrap gap-4 items-center">
          <Link
            href="/music"
            className="display text-sm tracking-widest px-8 py-4 bg-record-gold text-vinyl-black hover:bg-warm-ivory transition-colors"
          >
            EXPLORE MUSIC
          </Link>
          <Link
            href="/work-with-us"
            className="display text-sm tracking-widest px-8 py-4 border border-warm-ivory/40 text-warm-ivory hover:border-record-gold hover:text-record-gold transition-colors"
          >
            WORK WITH US ↗
          </Link>
        </div>
      </div>

      {/* Tricolour bottom rule */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="tricolour-rule h-1" aria-hidden>
          <span /><span /><span />
        </div>
      </div>
    </section>
  );
}
