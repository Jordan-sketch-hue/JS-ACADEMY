"use client";

import { useState } from "react";
import { Mail, MapPin, ExternalLink } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(e.currentTarget);
    await fetch("/api/enquiry", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(data)),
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
            GET IN<br />TOUCH.
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Info */}
          <div>
            <p className="text-muted font-body text-sm leading-relaxed mb-10">
              For media enquiries, general questions, or to connect with the label —
              fill out the form or use the contact details below.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                  <Mail size={14} className="text-record-gold" />
                </div>
                <div>
                  <div className="cat-number mb-1">Email</div>
                  <div className="text-warm-ivory text-sm font-body">info@shearerdonrecords.com</div>
                  <div className="text-xs text-muted/60 font-body">General enquiries</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                  <MapPin size={14} className="text-deep-green" />
                </div>
                <div>
                  <div className="cat-number mb-1">Base</div>
                  <div className="text-warm-ivory text-sm font-body">Jamaica, West Indies</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: "#1a1a1a", border: "1px solid #2a2a2a" }}>
                  <ExternalLink size={14} className="text-roots-red" />
                </div>
                <div>
                  <div className="cat-number mb-1">Social</div>
                  <div className="text-warm-ivory text-sm font-body">@shearerdonrecords</div>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-border">
              <div className="display text-sm text-muted mb-3">QUICK LINKS</div>
              <div className="space-y-2">
                {[
                  { label: "Work With Us", href: "/work-with-us" },
                  { label: "Artist Submissions", href: "/submissions" },
                  { label: "Music Licensing", href: "/licensing" },
                  { label: "Label Story", href: "/label" },
                ].map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="block text-xs text-muted hover:text-warm-ivory transition-colors font-body py-1 border-b border-transparent hover:border-border"
                  >
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            {submitted ? (
              <div className="p-10 border border-deep-green text-center" style={{ background: "#0d1a12" }}>
                <div className="display text-3xl text-deep-green mb-4">MESSAGE RECEIVED.</div>
                <p className="text-muted text-sm font-body">
                  We&apos;ll be in touch. Good music connects — so will we.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { name: "name", label: "Full Name", type: "text", required: true },
                  { name: "email", label: "Email Address", type: "email", required: true },
                  { name: "subject", label: "Subject", type: "text", required: true },
                ].map((f) => (
                  <div key={f.name}>
                    <label className="cat-number block mb-2">{f.label}</label>
                    <input
                      name={f.name}
                      type={f.type}
                      required={f.required}
                      className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors"
                      style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
                    />
                  </div>
                ))}
                <div>
                  <label className="cat-number block mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 text-sm font-body text-warm-ivory outline-none focus:border-record-gold transition-colors resize-none"
                    style={{ background: "#0d0d0d", border: "1px solid #2a2a2a" }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="display text-xs tracking-widest px-8 py-3 w-full border border-record-gold text-record-gold hover:bg-record-gold hover:text-vinyl-black transition-colors disabled:opacity-50"
                >
                  {loading ? "SENDING..." : "SEND MESSAGE ↗"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
