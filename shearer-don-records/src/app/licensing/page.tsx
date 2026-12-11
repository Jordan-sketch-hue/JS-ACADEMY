"use client";

import { useState } from "react";
import { Film, Tv, Radio, Globe } from "lucide-react";

const LICENSE_TYPES = [
  { id: "sync", label: "Sync Licensing", icon: Film, desc: "Film, TV, online video, documentary" },
  { id: "broadcast", label: "Broadcast", icon: Tv, desc: "Television, radio, streaming platforms" },
  { id: "digital", label: "Digital / Online", icon: Globe, desc: "Podcasts, YouTube, social media" },
  { id: "other", label: "Other / Commercial", icon: Radio, desc: "Advertising, events, other commercial use" },
];

export default function LicensingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(e.currentTarget);
    await fetch("/api/enquiry", {
      method: "POST",
      body: JSON.stringify({ ...Object.fromEntries(data), type: "licensing" }),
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
            MUSIC<br />LICENSING.
          </h1>
          <p className="text-muted font-body max-w-xl">
            Our catalogue is available for sync, broadcast, digital, and commercial licensing.
            All enquiries are reviewed directly by the label.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
          {LICENSE_TYPES.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                className="p-5"
                style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
              >
                <Icon size={16} className="text-deep-green mb-3" />
                <div className="display text-xs text-warm-ivory mb-1">{t.label.toUpperCase()}</div>
                <div className="text-[10px] text-muted/70 font-body">{t.desc}</div>
              </div>
            );
          })}
        </div>

        {submitted ? (
          <div className="p-16 border border-deep-green text-center" style={{ background: "#0d1a12" }}>
            <div className="display text-4xl text-deep-green mb-4">ENQUIRY RECEIVED.</div>
            <p className="text-muted text-sm font-body max-w-sm mx-auto">
              We&apos;ll review your licensing enquiry and respond with availability and terms.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="display text-2xl text-warm-ivory mb-4">HOW IT WORKS</div>
              <ol className="space-y-4">
                {[
                  "Submit your enquiry with the music you want to license and how it will be used.",
                  "We review for availability, existing claims, and suitability.",
                  "We respond with licensing terms, rate card, and clearance documentation.",
                  "Agreement signed — music cleared for use.",
                ].map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="display text-record-gold shrink-0 w-5">{i + 1}.</div>
                    <p className="text-xs text-muted font-body leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { name: "company", label: "Company / Production Name", type: "text" },
                { name: "contact_name", label: "Contact Person", type: "text" },
                { name: "email", label: "Email Address", type: "email" },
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
                <label className="cat-number block mb-2">Track(s) of Interest</label>
                <input
                  name="tracks"
                  type="text"
                  required
                  placeholder="e.g. The Time Is Now — Turbulence"
                  className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors placeholder:text-muted/40"
                  style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
                />
              </div>

              <div>
                <label className="cat-number block mb-2">Use Description</label>
                <textarea
                  name="use_description"
                  required
                  rows={4}
                  placeholder="What project, platform, territory, duration of use?"
                  className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors resize-none placeholder:text-muted/40"
                  style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="display text-xs tracking-widest px-8 py-3 w-full border border-deep-green text-deep-green hover:bg-deep-green hover:text-warm-ivory transition-colors disabled:opacity-50"
              >
                {loading ? "SENDING..." : "SUBMIT LICENSING ENQUIRY ↗"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
