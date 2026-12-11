import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Label Story — Shearer Don Records",
  description: "Who we are. Where we come from. Why we make music.",
};

export default function LabelPage() {
  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <div className="tricolour-rule mb-8" aria-hidden><span /><span /><span /></div>
          <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
            Shearer Don Records
          </div>
          <h1 className="display text-6xl md:text-8xl text-warm-ivory mb-6">
            THE LABEL<br />STORY.
          </h1>
        </div>

        {/* Mission block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          <div>
            <div className="display text-3xl text-record-gold mb-6">WHO WE ARE.</div>
            <p className="text-muted font-body text-sm leading-relaxed mb-4">
              Shearer Don Records is an independent Jamaican record label built on the belief that authentic
              roots culture and contemporary production can coexist — not as a compromise, but as an elevation.
            </p>
            <p className="text-muted font-body text-sm leading-relaxed">
              We exist to give platform to artists whose music carries meaning, whose lyrics carry weight,
              and whose cultural roots run deep.
            </p>
          </div>
          <div>
            <div className="display text-3xl text-deep-green mb-6">WHY WE DO IT.</div>
            <p className="text-muted font-body text-sm leading-relaxed mb-4">
              In a streaming era saturated with disposable content, we are deliberate. Every release we back
              is a statement — about where reggae music comes from, and where it deserves to go.
            </p>
            <p className="text-muted font-body text-sm leading-relaxed">
              Real music. Real culture. No borders.
            </p>
          </div>
        </div>

        {/* Stat blocks */}
        <div className="grid grid-cols-3 gap-px border border-border mb-20" style={{ background: "#2a2a2a" }}>
          {[
            { label: "THE SOUND", value: "ROOTS REGGAE", sub: "Modern production. Timeless spirit." },
            { label: "THE ROOTS", value: "JAMAICA", sub: "Born in culture. Built for the world." },
            { label: "THE CULTURE", value: "AUTHENTIC", sub: "No trends. No shortcuts." },
          ].map((s) => (
            <div
              key={s.label}
              className="p-8"
              style={{ background: "#090909", borderLeft: "3px solid" }}
            >
              <div className="cat-number mb-3">{s.label}</div>
              <div className="display text-2xl text-warm-ivory mb-2">{s.value}</div>
              <div className="text-xs text-muted font-body">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* EPK / Press */}
        <div className="p-8 mb-12 border border-border" style={{ background: "#0d0d0d" }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="display text-2xl text-warm-ivory mb-2">PRESS & EPK</div>
              <p className="text-xs text-muted font-body">
                Media assets, label biography, artist bios, and high-resolution press materials.
              </p>
            </div>
            <Link
              href="/contact"
              className="display text-xs tracking-widest px-8 py-3 border border-muted text-muted hover:border-warm-ivory hover:text-warm-ivory transition-colors whitespace-nowrap"
            >
              REQUEST PRESS KIT ↗
            </Link>
          </div>
        </div>

        {/* Contact row */}
        <div className="flex flex-col md:flex-row gap-4">
          <Link
            href="/work-with-us"
            className="flex-1 p-6 border border-roots-red hover:bg-roots-red/10 transition-colors text-center"
          >
            <div className="display text-sm text-roots-red mb-1">WORK WITH US</div>
            <div className="text-xs text-muted font-body">Production, collaboration, partnerships</div>
          </Link>
          <Link
            href="/contact"
            className="flex-1 p-6 border border-border hover:border-muted transition-colors text-center"
          >
            <div className="display text-sm text-warm-ivory mb-1">GENERAL CONTACT</div>
            <div className="text-xs text-muted font-body">Media, licensing, general enquiries</div>
          </Link>
        </div>
      </div>
    </div>
  );
}
