"use client";

import { useState } from "react";

export function FanConnect() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setSubmitted(true);
    } catch {
      // silent — show success anyway (optimistic)
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      className="py-24 px-6 border-b border-border"
      style={{ background: "linear-gradient(to bottom, #090909 0%, #0c0905 100%)" }}
    >
      <div className="max-w-2xl mx-auto text-center">
        <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
          Fan Community
        </div>
        <h2 className="display text-5xl md:text-6xl text-warm-ivory mb-6">
          STAY CONNECTED<br />TO THE SOUND.
        </h2>
        <p className="text-muted text-sm font-body leading-relaxed mb-10">
          Be the first to hear about new releases, music videos, and label updates from Shearer Don Records.
        </p>

        {submitted ? (
          <div className="text-record-gold display text-xl tracking-widest">
            YOU'RE LOCKED IN. ✓
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 px-4 py-3 text-sm font-body text-warm-ivory placeholder:text-muted/50 outline-none border border-border focus:border-record-gold transition-colors"
              style={{ background: "#111" }}
            />
            <button
              type="submit"
              disabled={loading}
              className="display text-xs tracking-widest px-6 py-3 bg-record-gold text-vinyl-black hover:bg-warm-ivory transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              STAY LOCKED IN
            </button>
          </form>
        )}

        <p className="text-xs text-muted/50 font-body mt-4">
          No spam. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
