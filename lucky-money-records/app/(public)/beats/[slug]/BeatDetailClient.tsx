"use client";

import { useState } from "react";
import Link from "next/link";
import { useBeatPlayer } from "@/components/beats/BeatPlayerProvider";

export function BeatDetailClient({ beat, tiers }: { beat: any; tiers: any[] }) {
  const { togglePlay, currentBeat, isPlaying } = useBeatPlayer();
  const [selectedTier, setSelectedTier] = useState<string | null>(tiers[0]?.id ?? null);
  const isCurrentBeat = currentBeat?.id === beat.id;

  const beatForPlayer = {
    id: beat.id,
    title: beat.title,
    artistName: beat.artistName ?? "Lucky Money Records",
    slug: beat.slug,
    coverArtUrl: beat.coverArtUrl,
    previewUrl: beat.previewUrl,
    bpm: beat.bpm,
    keySignature: beat.keySignature,
    priceUsd: Number(beat.priceUsd),
    pricingTier: beat.pricingTier,
  };

  return (
    <div style={{ marginTop: 40 }}>
      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 56, alignItems: "start" }}>
        {/* Cover + play */}
        <div>
          <div
            style={{
              aspectRatio: "1",
              background: beat.coverArtUrl ? `url(${beat.coverArtUrl}) center/cover` : "linear-gradient(135deg, #1B1B1B, #111)",
              borderRadius: 4,
              border: "1px solid rgba(212,175,55,0.1)",
              position: "relative",
              cursor: "pointer",
            }}
            onClick={() => beat.previewUrl && togglePlay(beatForPlayer)}
          >
            <div style={{
              position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(0,0,0,0.3)",
            }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {isCurrentBeat && isPlaying ? (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="#080808">
                    <rect x="4" y="4" width="5" height="12" rx="1" />
                    <rect x="11" y="4" width="5" height="12" rx="1" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="#080808">
                    <path d="M6 4l12 6-12 6V4z" />
                  </svg>
                )}
              </div>
            </div>
          </div>
          {!beat.previewUrl && (
            <p style={{ color: "var(--silver)", fontSize: 12, textAlign: "center", marginTop: 8 }}>No preview available</p>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(36px, 5vw, 64px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 16 }}>
            {beat.title}
          </h1>
          <div style={{ display: "flex", gap: 24, marginBottom: 32 }}>
            {beat.bpm && <Stat label="BPM" value={beat.bpm} />}
            {beat.keySignature && <Stat label="Key" value={beat.keySignature} />}
            {beat.genrePrimary && <Stat label="Genre" value={beat.genrePrimary} />}
            {beat.mood && <Stat label="Mood" value={beat.mood} />}
          </div>

          {/* License tiers */}
          <div style={{ marginBottom: 32 }}>
            <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 16 }}>Choose a License</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {tiers.map((t) => (
                <label key={t.id} style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 16px",
                  background: selectedTier === t.id ? "rgba(212,175,55,0.08)" : "var(--graphite)",
                  border: `1px solid ${selectedTier === t.id ? "var(--gold)" : "rgba(212,175,55,0.1)"}`,
                  borderRadius: 4,
                  cursor: "pointer",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <input type="radio" name="tier" value={t.id} checked={selectedTier === t.id} onChange={() => setSelectedTier(t.id)} style={{ accentColor: "var(--gold)" }} />
                    <span style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 14 }}>{t.name}</span>
                  </div>
                  <span style={{ color: "var(--gold)", fontWeight: 700, fontSize: 16 }}>${Number(t.priceUsd).toFixed(0)}</span>
                </label>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <Link
              href={`/beat-licensing?beat=${beat.slug}&tier=${selectedTier ?? ""}`}
              style={{
                flex: 1,
                background: "var(--gold)",
                color: "#080808",
                padding: "14px 24px",
                textAlign: "center",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: 2,
              }}
            >
              License This Beat
            </Link>
            <Link
              href="/contact"
              style={{
                border: "1px solid rgba(212,175,55,0.3)",
                color: "var(--silver)",
                padding: "14px 24px",
                fontFamily: "var(--font-body)",
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: 2,
              }}
            >
              Custom Exclusive
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div>
      <p style={{ color: "var(--silver)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>{label}</p>
      <p style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 15 }}>{value}</p>
    </div>
  );
}
