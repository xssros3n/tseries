"use client";

import Section from "@/components/ui/Section";
import { newsItems } from "@/data/mockData";

export default function NewsSection() {
  return (
    <Section id="news" className="py-24 md:py-32">
      <div className="mb-12 px-6 md:px-0">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Updates
        </span>
        <h2 className="mt-2 font-display text-4xl font-black uppercase leading-tight text-white md:text-6xl">
          Latest News
        </h2>
      </div>

      <div className="grid gap-5 px-6 md:grid-cols-2 md:px-0">
        {newsItems.map((item, i) => (
          <a
            key={item.id}
            href="#"
            className={`group relative overflow-hidden rounded-2xl bg-dark-card ${
              i === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : ""
            }`}
          >
            <div className={`relative overflow-hidden ${i === 0 ? "aspect-video md:aspect-auto" : "aspect-video"}`}>
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-all duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            <div className={`flex flex-col justify-center p-6 ${i === 0 ? "md:p-8" : ""}`}>
              <div className="mb-3 flex items-center gap-3">
                <span className="rounded bg-brand/20 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand">
                  {item.category}
                </span>
                <span className="font-mono text-xs text-gray-600">
                  {item.date}
                </span>
              </div>
              <h3 className={`font-bold text-white ${i === 0 ? "text-xl md:text-2xl" : "text-base"}`}>
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400 line-clamp-2">
                {item.excerpt}
              </p>
              <span className="mt-4 font-mono text-xs uppercase tracking-wider text-brand">
                Read More &rarr;
              </span>
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
