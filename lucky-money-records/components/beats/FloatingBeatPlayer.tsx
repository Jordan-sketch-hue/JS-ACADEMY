"use client";

import Link from "next/link";
import { useBeatPlayer } from "./BeatPlayerProvider";

function formatTime(s: number) {
  if (!s || isNaN(s)) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

export function FloatingBeatPlayer() {
  const { currentBeat, isPlaying, currentTime, duration, volume, isLoading, pause, resume, seek, setVolume, stop } = useBeatPlayer();

  if (!currentBeat) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: "rgba(8,8,8,0.97)",
        backdropFilter: "blur(16px)",
        borderTop: "1px solid rgba(212,175,55,0.3)",
        padding: "0 24px",
        height: 72,
        display: "flex",
        alignItems: "center",
        gap: 16,
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Cover art */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 4,
          background: currentBeat.coverArtUrl
            ? `url(${currentBeat.coverArtUrl}) center/cover`
            : "linear-gradient(135deg, #1B1B1B, #111)",
          flexShrink: 0,
          border: "1px solid rgba(212,175,55,0.2)",
        }}
      />

      {/* Beat info */}
      <div style={{ minWidth: 0, flex: "0 0 180px" }}>
        <Link
          href={`/beats/${currentBeat.slug}`}
          style={{
            color: "var(--platinum)",
            fontSize: 13,
            fontWeight: 600,
            display: "block",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {currentBeat.title}
        </Link>
        <p style={{ color: "var(--silver)", fontSize: 11, marginTop: 2 }}>
          {currentBeat.bpm ? `${currentBeat.bpm} BPM` : ""}
          {currentBeat.bpm && currentBeat.keySignature ? " · " : ""}
          {currentBeat.keySignature ?? ""}
        </p>
      </div>

      {/* Play/Pause */}
      <button
        onClick={isPlaying ? pause : resume}
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "var(--gold)",
          border: "none",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          color: "#080808",
          fontSize: 16,
        }}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isLoading ? (
          <span style={{ fontSize: 10 }}>···</span>
        ) : isPlaying ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            <rect x="2" y="2" width="4" height="10" rx="1" />
            <rect x="8" y="2" width="4" height="10" rx="1" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            <path d="M3 2l9 5-9 5V2z" />
          </svg>
        )}
      </button>

      {/* Progress bar */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
        <span style={{ color: "var(--silver)", fontSize: 11, flexShrink: 0 }}>
          {formatTime(currentTime)}
        </span>
        <div
          style={{ flex: 1, height: 3, background: "rgba(150,150,150,0.2)", borderRadius: 2, cursor: "pointer", position: "relative" }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            seek(ratio * duration);
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              height: "100%",
              width: `${progress}%`,
              background: "var(--gold)",
              borderRadius: 2,
              transition: "width 0.1s linear",
            }}
          />
        </div>
        <span style={{ color: "var(--silver)", fontSize: 11, flexShrink: 0 }}>
          {formatTime(duration)}
        </span>
      </div>

      {/* Volume */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="var(--silver)">
          <path d="M2 5v4h2.5L8 12V2L4.5 5H2zm8 2a2.5 2.5 0 0 0-1.5-2.3v4.6A2.5 2.5 0 0 0 10 7z" />
        </svg>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          style={{ width: 64, accentColor: "var(--gold)" }}
        />
      </div>

      {/* Close */}
      <button
        onClick={stop}
        style={{ background: "none", border: "none", cursor: "pointer", color: "var(--silver)", padding: 4, flexShrink: 0 }}
        aria-label="Close player"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
          <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}
