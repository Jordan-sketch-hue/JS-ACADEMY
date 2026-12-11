"use client";

import { useState } from "react";

export default function SubmissionsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(e.currentTarget);
    await fetch("/api/enquiry", {
      method: "POST",
      body: JSON.stringify({ ...Object.fromEntries(data), type: "artist_submission" }),
      headers: { "Content-Type": "application/json" },
    });
    setLoading(false);
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen pt-32 px-6 pb-24">
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <div className="tricolour-rule mb-8" aria-hidden><span /><span /><span /></div>
          <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
            Shearer Don Records
          </div>
          <h1 className="display text-6xl md:text-8xl text-warm-ivory mb-6">
            ARTIST<br />SUBMISSIONS.
          </h1>
          <p className="text-muted font-body max-w-xl">
            We&apos;re selective because we care. If your music carries real culture and you&apos;re
            committed to the craft, we want to hear you.
          </p>
        </div>

        {/* What we look for */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
          {[
            { title: "ROOTS CULTURE", body: "Your music should come from somewhere real. We value authenticity over trends." },
            { title: "ORIGINAL ARTISTRY", body: "Covers are covers. We want your voice, your story, your sound." },
            { title: "PROFESSIONAL QUALITY", body: "Demo quality is fine, but the recording should be clear enough to evaluate properly." },
          ].map((c) => (
            <div
              key={c.title}
              className="p-6"
              style={{ background: "#0d0d0d", border: "1px solid #2a2a2a", borderLeft: "3px solid #E2B92E" }}
            >
              <div className="display text-sm text-record-gold mb-3">{c.title}</div>
              <p className="text-xs text-muted font-body leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>

        {submitted ? (
          <div className="p-16 border border-record-gold text-center" style={{ background: "#1a1200" }}>
            <div className="display text-4xl text-record-gold mb-4">SUBMISSION RECEIVED.</div>
            <p className="text-muted text-sm font-body max-w-sm mx-auto">
              We review every submission. If we hear something that resonates, we&apos;ll be in touch.
              Keep creating.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
            {[
              { name: "artist_name", label: "Artist / Stage Name", type: "text" },
              { name: "real_name", label: "Full Legal Name", type: "text" },
              { name: "email", label: "Email Address", type: "email" },
              { name: "phone", label: "Phone Number", type: "tel", required: false },
              { name: "nationality", label: "Country / Nationality", type: "text" },
            ].map((f) => (
              <div key={f.name}>
                <label className="cat-number block mb-2">{f.label}{f.required === false ? " (Optional)" : ""}</label>
                <input
                  name={f.name}
                  type={f.type}
                  required={f.required !== false}
                  className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors"
                  style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
                />
              </div>
            ))}

            <div>
              <label className="cat-number block mb-2">Genre / Style</label>
              <select
                name="genre"
                required
                className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors"
                style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
              >
                <option value="">Select genre</option>
                {["Roots Reggae", "Dancehall", "Lovers Rock", "Gospel Reggae", "Conscious Reggae", "Other"].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="cat-number block mb-2">Music Link (SoundCloud, YouTube, Drive, etc.)</label>
              <input
                name="music_link"
                type="url"
                required
                placeholder="https://"
                className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors"
                style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
              />
            </div>

            <div>
              <label className="cat-number block mb-2">About Your Music</label>
              <textarea
                name="bio"
                required
                rows={5}
                placeholder="Tell us about yourself, your musical background, and what you're trying to say with your music."
                className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors resize-none placeholder:text-muted/40"
                style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="display text-xs tracking-widest px-10 py-4 border border-record-gold text-record-gold hover:bg-record-gold hover:text-vinyl-black transition-colors disabled:opacity-50"
            >
              {loading ? "SUBMITTING..." : "SUBMIT FOR CONSIDERATION ↗"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
