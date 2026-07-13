"use client";

import Section from "@/components/ui/Section";
import { upcomingReleases } from "@/data/mockData";

export default function UpcomingReleases() {
  return (
    <Section className="py-24 md:py-32">
      <div className="mb-12 px-6 md:px-0">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Coming Soon
        </span>
        <h2 className="mt-2 font-display text-4xl font-black uppercase leading-tight text-white md:text-6xl">
          Upcoming Releases
        </h2>
      </div>

      <div className="flex gap-5 overflow-x-auto px-6 pb-4 md:gap-8 md:px-0"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
        {upcomingReleases.map((release, i) => (
          <a
            key={release.id}
            href="#"
            className="group flex w-[200px] shrink-0 flex-col md:w-[260px]"
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-dark-card">
              <img
                src={release.cover}
                alt={release.title}
                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/30" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="inline-block rounded-full bg-brand/90 px-3 py-1 backdrop-blur-sm">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                    {release.releaseDate}
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white md:text-base">
                  {release.title}
                </h3>
                <p className="mt-1 text-xs text-gray-500">{release.artist}</p>
              </div>
              <span className="shrink-0 rounded bg-dark-card px-2 py-0.5 font-mono text-[10px] uppercase text-gray-500">
                {release.category}
              </span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
