"use client";

import { createContext, useContext, useRef, useState, useCallback, ReactNode } from "react";

export type Beat = {
  id: string;
  title: string;
  artistName: string;
  slug: string;
  coverArtUrl: string | null;
  previewUrl: string | null;
  bpm: number | null;
  keySignature: string | null;
  priceUsd: number;
  pricingTier: string;
};

type PlayerState = {
  currentBeat: Beat | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isLoading: boolean;
};

type PlayerActions = {
  play: (beat: Beat) => void;
  pause: () => void;
  resume: () => void;
  togglePlay: (beat: Beat) => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  stop: () => void;
};

const BeatPlayerContext = createContext<(PlayerState & PlayerActions) | null>(null);

export function useBeatPlayer() {
  const ctx = useContext(BeatPlayerContext);
  if (!ctx) throw new Error("useBeatPlayer must be used within BeatPlayerProvider");
  return ctx;
}

export function BeatPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentBeat, setCurrentBeat] = useState<Beat | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [isLoading, setIsLoading] = useState(false);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = volume;

      audioRef.current.ontimeupdate = () => {
        setCurrentTime(audioRef.current?.currentTime ?? 0);
      };
      audioRef.current.ondurationchange = () => {
        setDuration(audioRef.current?.duration ?? 0);
      };
      audioRef.current.onended = () => {
        setIsPlaying(false);
        setCurrentTime(0);
      };
      audioRef.current.onwaiting = () => setIsLoading(true);
      audioRef.current.oncanplay = () => setIsLoading(false);
    }
    return audioRef.current;
  }, [volume]);

  const play = useCallback((beat: Beat) => {
    if (!beat.previewUrl) return;
    const audio = getAudio();

    if (currentBeat?.id === beat.id) {
      audio.play().then(() => setIsPlaying(true)).catch(console.error);
      return;
    }

    audio.pause();
    audio.src = beat.previewUrl;
    audio.currentTime = 0;
    setCurrentBeat(beat);
    setIsLoading(true);
    audio.play().then(() => setIsPlaying(true)).catch(console.error);
  }, [currentBeat, getAudio]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const resume = useCallback(() => {
    audioRef.current?.play().then(() => setIsPlaying(true)).catch(console.error);
  }, []);

  const togglePlay = useCallback((beat: Beat) => {
    if (currentBeat?.id === beat.id && isPlaying) {
      pause();
    } else {
      play(beat);
    }
  }, [currentBeat, isPlaying, play, pause]);

  const seek = useCallback((time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setCurrentTime(time);
    }
  }, []);

  const setVolume = useCallback((vol: number) => {
    setVolumeState(vol);
    if (audioRef.current) audioRef.current.volume = vol;
  }, []);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
    }
    setCurrentBeat(null);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
  }, []);

  return (
    <BeatPlayerContext.Provider value={{
      currentBeat, isPlaying, currentTime, duration, volume, isLoading,
      play, pause, resume, togglePlay, seek, setVolume, stop,
    }}>
      {children}
    </BeatPlayerContext.Provider>
  );
}
