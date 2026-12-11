import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Productions & Riddims — Shearer Don Records",
  description: "The riddim archive. Original productions and collaborative riddim projects from Shearer Don Records.",
};

export default function ProductionsPage() {
  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <div className="tricolour-rule mb-8" aria-hidden><span /><span /><span /></div>
          <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
            Shearer Don Records
          </div>
          <h1 className="display text-6xl md:text-8xl text-warm-ivory mb-6">
            THE RIDDIM<br />ARCHIVE.
          </h1>
          <p className="text-muted font-body max-w-xl">
            Original riddims, productions, and instrumentals from the Shearer Don Records studio.
            Available for licensing, collaboration and new artist contributions.
          </p>
        </div>

        {/* Coming soon state */}
        <div className="border border-dashed border-border rounded-sm p-16 text-center">
          <div
            className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center vinyl-spin"
            style={{ background: "radial-gradient(circle, #1a1a1a 0%, #090909 100%)", border: "1px solid #333" }}
          >
            <div className="w-6 h-6 rounded-full" style={{ background: "#E2B92E" }}>
              <div className="w-2 h-2 rounded-full bg-vinyl-black mx-auto mt-2" />
            </div>
          </div>
          <div className="display text-3xl text-muted/40 mb-4">RIDDIMS DROPPING SOON</div>
          <p className="text-xs text-muted/40 font-body max-w-sm mx-auto">
            The production archive is being curated.
            Check back for riddim releases and licensing opportunities.
          </p>
        </div>

        {/* Licensing CTA */}
        <div className="mt-16 p-8 border border-border" style={{ background: "#0d0d0d" }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="display text-2xl text-warm-ivory mb-2">LICENCE A RIDDIM</div>
              <p className="text-xs text-muted font-body">
                Looking for a riddim for your project? Contact us for sync licensing, artist additions, and production collaborations.
              </p>
            </div>
            <a
              href="/licensing"
              className="display text-xs tracking-widest px-8 py-3 border border-deep-green text-deep-green hover:bg-deep-green hover:text-warm-ivory transition-colors whitespace-nowrap"
            >
              LICENSING ENQUIRY ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
