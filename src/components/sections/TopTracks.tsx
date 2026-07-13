"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import { tracks } from "@/data/mockData";
import { Play, Pause, MusicNote } from "phosphor-react";

type Category = "bollywood" | "regional" | "pop";

const tabs: { key: Category; label: string }[] = [
  { key: "bollywood", label: "Bollywood" },
  { key: "regional", label: "Regional" },
  { key: "pop", label: "Pop" },
];

interface TopTracksProps {
  onPlayTrack: (track: any) => void;
  currentTrack: any;
  isPlaying: boolean;
}

export default function TopTracks({ onPlayTrack, currentTrack, isPlaying }: TopTracksProps) {
  const [activeTab, setActiveTab] = useState<Category>("bollywood");

  const filteredTracks = tracks.filter((t) => t.category === activeTab);
  const featuredTrack = filteredTracks[0];

  return (
    <Section className="py-24 md:py-32">
      <div className="mb-12 px-6 md:px-0">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Trending Now
        </span>
        <h2 className="mt-2 font-display text-4xl font-black uppercase leading-tight text-white md:text-6xl">
          Top Tracks
        </h2>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl bg-dark-card px-6 md:px-0">
          {featuredTrack && (
            <div className="flex flex-col gap-6 p-8">
              <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-xl">
                <img
                  src={featuredTrack.cover}
                  alt={featuredTrack.title}
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => onPlayTrack(featuredTrack)}
                  className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 hover:bg-black/40"
                >
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full transition-all duration-300 ${
                      currentTrack?.id === featuredTrack.id && isPlaying
                        ? "bg-brand shadow-[0_0_30px_rgba(239,26,38,0.5)]"
                        : "bg-white/20 backdrop-blur-md"
                    }`}
                  >
                    {currentTrack?.id === featuredTrack.id && isPlaying ? (
                      <Pause size={28} weight="fill" className="text-white" />
                    ) : (
                      <Play size={28} weight="fill" className="text-white" />
                    )}
                  </div>
                </button>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">
                  {featuredTrack.title}
                </h3>
                <p className="text-sm text-gray-400">{featuredTrack.artist}</p>
                <p className="mt-1 font-mono text-xs text-gray-600">
                  {featuredTrack.album} &middot; {featuredTrack.duration}
                </p>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="mb-6 flex gap-1 rounded-xl bg-dark-card p-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 rounded-lg px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                  activeTab === tab.key
                    ? "bg-brand text-white shadow-lg"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-1">
            {filteredTracks.slice(0, 8).map((track) => (
              <button
                key={track.id}
                onClick={() => onPlayTrack(track)}
                className={`group flex items-center gap-4 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
                  currentTrack?.id === track.id
                    ? "bg-dark-card"
                    : "hover:bg-dark-card/50"
                }`}
              >
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={track.cover}
                    alt={track.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all group-hover:bg-black/40">
                    {currentTrack?.id === track.id && isPlaying ? (
                      <Pause size={14} weight="fill" className="text-white" />
                    ) : (
                      <Play size={14} weight="fill" className="text-white" />
                    )}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">
                    {track.title}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {track.artist}
                  </p>
                </div>
                <span className="font-mono text-xs text-gray-600">
                  {track.duration}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
