"use client";

import { useState } from "react";
import { Music, Users, FileText, Handshake } from "lucide-react";

const ENQUIRY_TYPES = [
  {
    id: "music_production",
    label: "Music Production",
    icon: Music,
    colour: "#C51B24",
    desc: "Original riddims, beats, and production for your project.",
  },
  {
    id: "artist_collaboration",
    label: "Artist Collaboration",
    icon: Users,
    colour: "#E2B92E",
    desc: "Feature collaborations, riddim contributions, and joint releases.",
  },
  {
    id: "music_licensing",
    label: "Music Licensing",
    icon: FileText,
    colour: "#08783E",
    desc: "Sync licensing, film & TV, commercial and media placements.",
  },
  {
    id: "industry_partnership",
    label: "Industry Partnership",
    icon: Handshake,
    colour: "#F1EDE2",
    desc: "Distribution deals, label partnerships, and strategic alliances.",
  },
];

export default function WorkWithUsPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(e.currentTarget);
    await fetch("/api/enquiry", {
      method: "POST",
      body: JSON.stringify({ ...Object.fromEntries(data), type: selected }),
      headers: { "Content-Type": "application/json" },
    });
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <div className="tricolour-rule mb-8" aria-hidden><span /><span /><span /></div>
          <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
            Shearer Don Records
          </div>
          <h1 className="display text-6xl md:text-8xl text-warm-ivory mb-6">
            LET&apos;S BUILD<br />SOMETHING.
          </h1>
          <p className="text-muted font-body max-w-xl">
            Whether you&apos;re an artist, a brand, or an industry partner —
            if you believe in real music and authentic culture, we want to hear from you.
          </p>
        </div>

        {submitted ? (
          <div className="p-16 border border-deep-green text-center" style={{ background: "#0d1a12" }}>
            <div className="display text-4xl text-deep-green mb-4">ENQUIRY RECEIVED.</div>
            <p className="text-muted text-sm font-body max-w-sm mx-auto">
              We review every enquiry personally. If it&apos;s a good fit, we&apos;ll be in touch within 5 business days.
            </p>
          </div>
        ) : (
          <>
            {/* Type selector */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
              {ENQUIRY_TYPES.map((t) => {
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    onClick={() => setSelected(t.id)}
                    className="p-5 border text-left transition-all"
                    style={{
                      background: selected === t.id ? "#111" : "#0d0d0d",
                      borderColor: selected === t.id ? t.colour : "#2a2a2a",
                    }}
                  >
                    <Icon size={18} style={{ color: t.colour }} className="mb-3" />
                    <div className="display text-xs text-warm-ivory mb-1">{t.label.toUpperCase()}</div>
                    <div className="text-[10px] text-muted/70 font-body leading-relaxed">{t.desc}</div>
                  </button>
                );
              })}
            </div>

            {/* Form — shown after type is selected */}
            {selected && (
              <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
                <div className="p-4 border border-muted/20" style={{ background: "#0a0a0a" }}>
                  <div className="cat-number">Selected</div>
                  <div className="display text-sm text-warm-ivory">
                    {ENQUIRY_TYPES.find((t) => t.id === selected)?.label.toUpperCase()}
                  </div>
                </div>

                {[
                  { name: "name", label: "Full Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "company", label: "Company / Artist Name", type: "text" },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="cat-number block mb-2">{f.label}</label>
                    <input
                      name={f.name}
                      type={f.type}
                      required
                      className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors"
                      style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
                    />
                  </div>
                ))}
                <div>
                  <label className="cat-number block mb-2">Tell Us About Your Project</label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="What are you working on? What do you need? What makes this project worth building together?"
                    className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors resize-none placeholder:text-muted/40"
                    style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="display text-xs tracking-widest px-10 py-4 border border-record-gold text-record-gold hover:bg-record-gold hover:text-vinyl-black transition-colors disabled:opacity-50"
                >
                  {loading ? "SENDING..." : "SUBMIT ENQUIRY ↗"}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
