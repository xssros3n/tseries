"use client";

import { useRef } from "react";
import Section from "@/components/ui/Section";
import { newReleases } from "@/data/mockData";
import { Play } from "phosphor-react";

export default function MusicCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <Section id="music" className="py-24 md:py-32">
      <div className="mb-12 flex items-end justify-between px-6 md:px-0">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
            New & Trending
          </span>
          <h2 className="mt-2 font-display text-4xl font-black uppercase leading-tight text-white md:text-6xl">
            New Releases
          </h2>
        </div>
        <a
          href="#"
          className="hidden font-mono text-xs uppercase tracking-wider text-gray-400 transition-colors hover:text-white md:inline-block"
        >
          View All &rarr;
        </a>
      </div>

      <div
        ref={scrollRef}
        className="scrollbar-hide flex gap-5 overflow-x-auto px-6 pb-4 md:gap-6 md:px-0"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {newReleases.map((album) => (
          <a
            key={album.id}
            href="#"
            className="group flex w-[180px] shrink-0 flex-col gap-3 md:w-[220px]"
          >
            <div className="relative aspect-square overflow-hidden rounded-lg bg-dark-card">
              <img
                src={album.cover}
                alt={album.title}
                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/40">
                <div className="flex h-12 w-12 translate-y-4 items-center justify-center rounded-full bg-brand opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <Play size={20} weight="fill" className="text-white" />
                </div>
              </div>
              <div className="absolute right-2 top-2 rounded bg-dark-base/80 px-2 py-0.5 font-mono text-[10px] uppercase text-gray-400 backdrop-blur-sm">
                {album.year}
              </div>
            </div>
            <div>
              <h3 className="truncate text-sm font-bold text-white">
                {album.title}
              </h3>
              <p className="truncate text-xs text-gray-500">{album.artist}</p>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-8 px-6 md:px-0 md:hidden">
        <a
          href="#"
          className="font-mono text-xs uppercase tracking-wider text-brand"
        >
          View All &rarr;
        </a>
      </div>
    </Section>
  );
}
