import Link from "next/link";

export function LabelStory() {
  return (
    <section
      className="py-32 px-6 border-b border-border relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #090909 0%, #0a0505 50%, #090909 100%)" }}
    >
      {/* Background tricolour accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 flex flex-col">
        <div className="flex-1 bg-roots-red" />
        <div className="flex-1 bg-record-gold" />
        <div className="flex-1 bg-deep-green" />
      </div>

      <div className="max-w-4xl mx-auto pl-8 md:pl-16">
        <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-6">
          The Story Behind the Sound
        </div>

        <h2 className="display leading-none mb-8" style={{ fontSize: "clamp(3rem, 8vw, 7rem)" }}>
          <span className="text-muted/60">MORE THAN</span><br />
          <span className="text-warm-ivory">A RECORD.</span>
        </h2>

        <p className="text-muted text-base md:text-lg font-body leading-relaxed max-w-2xl mb-10">
          A digital home for the music, the voices and the creative work behind Shearer Don Records.
          Independent, Jamaican, rooted in culture.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="border-l border-record-gold/30 pl-4">
            <div className="display text-3xl text-record-gold mb-1">THE SOUND</div>
            <div className="text-xs text-muted font-body">Roots reggae and riddim culture</div>
          </div>
          <div className="border-l border-roots-red/30 pl-4">
            <div className="display text-3xl text-roots-red mb-1">THE ROOTS</div>
            <div className="text-xs text-muted font-body">Independent Jamaican label</div>
          </div>
          <div className="border-l border-deep-green/30 pl-4">
            <div className="display text-3xl text-deep-green mb-1">THE CULTURE</div>
            <div className="text-xs text-muted font-body">Music with meaning and legacy</div>
          </div>
        </div>

        <Link
          href="/label"
          className="display text-sm tracking-widest px-8 py-4 border border-warm-ivory/40 text-warm-ivory hover:border-record-gold hover:text-record-gold transition-colors inline-block"
        >
          DISCOVER THE LABEL ↗
        </Link>
      </div>
    </section>
  );
}
