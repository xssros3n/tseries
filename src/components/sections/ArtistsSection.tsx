"use client";

import Section from "@/components/ui/Section";
import { artists } from "@/data/mockData";

export default function ArtistsSection() {
  return (
    <Section id="artists" className="py-24 md:py-32">
      <div className="mb-12 px-6 md:px-0">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Talent
        </span>
        <h2 className="mt-2 font-display text-4xl font-black uppercase leading-tight text-white md:text-6xl">
          Featured Artists
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 px-6 md:grid-cols-3 md:gap-4 lg:grid-cols-6 md:px-0">
        {artists.map((artist, i) => {
          const isLarge = i === 0;
          return (
            <a
              key={artist.id}
              href="#"
              className={`group relative overflow-hidden rounded-2xl bg-dark-card ${
                isLarge ? "col-span-2 row-span-2" : ""
              }`}
            >
              <div className={`relative ${isLarge ? "aspect-[4/5]" : "aspect-square"}`}>
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <h3 className={`font-bold text-white ${isLarge ? "text-xl md:text-2xl" : "text-sm md:text-base"}`}>
                    {artist.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">{artist.genre}</p>
                  <p className="mt-0.5 font-mono text-[10px] text-gray-500">
                    {artist.albums} albums
                  </p>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </Section>
  );
}
