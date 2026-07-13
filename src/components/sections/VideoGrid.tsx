"use client";

import { useState } from "react";
import Section from "@/components/ui/Section";
import { videos } from "@/data/mockData";
import { Play } from "phosphor-react";

export default function VideoGrid() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <Section id="videos" className="py-24 md:py-32">
      <div className="mb-12 px-6 md:px-0">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Watch
        </span>
        <h2 className="mt-2 font-display text-4xl font-black uppercase leading-tight text-white md:text-6xl">
          Latest Videos
        </h2>
      </div>

      <div className="grid gap-4 px-6 md:grid-cols-2 md:gap-5 md:px-0 lg:grid-cols-3">
        {videos.map((video, i) => (
          <button
            key={video.id}
            onClick={() => setActiveVideo(video.youtubeId)}
            className="group relative aspect-video overflow-hidden rounded-xl bg-dark-card text-left"
          >
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                alt={video.title}
                className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:saturate-[1.3]"
                loading={i < 3 ? "eager" : "lazy"}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute inset-0 animate-ping rounded-full bg-brand/40" style={{ animationDuration: '2s' }} />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand shadow-[0_0_30px_rgba(239,26,38,0.3)] transition-all duration-300 group-hover:scale-110">
                  <Play size={24} weight="fill" className="ml-1 text-white" />
                </div>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 translate-y-2 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 pt-16 transition-all duration-500 group-hover:translate-y-0">
              <p className="text-sm font-semibold text-white line-clamp-2">
                {video.title}
              </p>
              <div className="mt-2 flex items-center gap-3">
                <span className="rounded bg-brand/20 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                  {video.category}
                </span>
                <span className="font-mono text-xs text-gray-400">
                  {video.views} views
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeVideo && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideo(null)}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveVideo(null);
            }}
            className="absolute right-6 top-6 text-2xl text-gray-400 transition-colors hover:text-white"
            aria-label="Close"
          >
            &times;
          </button>
          <div
            className="aspect-video w-full max-w-4xl overflow-hidden rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </div>
      )}
    </Section>
  );
}
