"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, X } from "phosphor-react";

interface AudioPlayerProps {
  track: {
    title: string;
    artist: string;
    cover: string;
    audioUrl: string;
  } | null;
  onClose: () => void;
}

export default function AudioPlayer({ track, onClose }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [duration, setDuration] = useState("0:00");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const howlerRef = useRef<any>(null);

  useEffect(() => {
    if (!track?.audioUrl) return;
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime("0:00");
    setDuration("0:00");
  }, [track?.audioUrl]);

  useEffect(() => {
    if (!track?.audioUrl) return;
    const loadHowler = async () => {
      try {
        const Howler = (await import("howler")).Howl;
        if (howlerRef.current) {
          howlerRef.current.unload();
        }
        const howl = new Howler({
          src: [track.audioUrl],
          html5: true,
          preload: true,
          onload: () => {
            const d = howl.duration();
            setDuration(formatTime(d));
          },
          onplay: () => setIsPlaying(true),
          onpause: () => setIsPlaying(false),
          onend: () => {
            setIsPlaying(false);
            setProgress(0);
            setCurrentTime("0:00");
          },
          onseek: () => {
            const d = howl.duration();
            const seek = howl.seek() as number;
            setProgress(d > 0 ? (seek / d) * 100 : 0);
            setCurrentTime(formatTime(seek));
          },
        });
        howlerRef.current = howl;
      } catch {
        console.warn("Howler not available");
      }
    };
    loadHowler();
    return () => {
      if (howlerRef.current) {
        howlerRef.current.unload();
      }
    };
  }, [track?.audioUrl]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && howlerRef.current) {
      interval = setInterval(() => {
        const howl = howlerRef.current;
        if (howl && howl.playing()) {
          const seek = howl.seek() as number;
          const d = howl.duration();
          setProgress(d > 0 ? (seek / d) * 100 : 0);
          setCurrentTime(formatTime(seek));
        }
      }, 200);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const formatTime = (t: number) => {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const togglePlay = () => {
    const howl = howlerRef.current;
    if (!howl) return;
    if (howl.playing()) {
      howl.pause();
    } else {
      howl.play();
    }
  };

  if (!track) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-surface/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-3 md:px-8">
        <div className="flex shrink-0 items-center gap-3">
          <img
            src={track.cover}
            alt={track.title}
            className="h-12 w-12 rounded object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {track.title}
            </p>
            <p className="truncate text-xs text-gray-400">{track.artist}</p>
          </div>
        </div>
        <button
          onClick={togglePlay}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-light"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause size={18} weight="fill" />
          ) : (
            <Play size={18} weight="fill" />
          )}
        </button>
        <div className="hidden flex-1 items-center gap-3 sm:flex">
          <span className="font-mono text-xs text-gray-400">{currentTime}</span>
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-dark-border">
            <div
              className="h-full rounded-full bg-brand transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-xs text-gray-400">{duration}</span>
        </div>
        <button
          onClick={() => {
            if (howlerRef.current) howlerRef.current.unload();
            onClose();
          }}
          className="shrink-0 text-gray-400 transition-colors hover:text-white"
          aria-label="Close player"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
