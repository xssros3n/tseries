import Link from "next/link";
import Hero from "@/components/Hero";

const featuredAlbums = [
  { title: "DHAMAAL 4", artist: "Ajay Devgn", year: "2026", img: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg" },
  { title: "PATI PATNI AUR WOH DO", artist: "Ayushmann Khurrana", year: "2026", img: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2839.jpg" },
  { title: "MUSAFIR CAFE", artist: "Vikrant Massey", year: "2026", img: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg" },
  { title: "PEDDI", artist: "Ram Charan", year: "2026", img: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2822.jpg" },
  { title: "CHANN", artist: "Various Artists", year: "2026", img: "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg" },
  { title: "BORDER 2", artist: "Various Artists", year: "2026", img: "https://www.tseries.com/assets/album/images/180_180/SCIDT-99.jpg" },
];

const latestVideos = [
  { title: "Kaafi Hai Na — Musafir Cafe", id: "n90OVV69e9A", views: "2.5M" },
  { title: "Paisa Lao — Dhamaal 4", id: "tkXRK8CxbqY", views: "3.1M" },
  { title: "SAREE — Dhamaal 4", id: "zAEA3h529ZU", views: "5.7M" },
  { title: "QEHER — Guru Randhawa", id: "cyUnbQ2IK_w", views: "6.3M" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Marquee ticker */}
      <div className="relative z-10 overflow-hidden border-y border-dark-border bg-dark-surface/60 py-3.5 backdrop-blur-sm">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, idx) => (
            <div key={idx} className="flex shrink-0 items-center gap-10 px-6">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">● New</span>
              <span className="text-sm text-gray-500">Dhamaal 4 — Paisa Lao Out Now</span>
              <span className="h-1 w-1 rounded-full bg-gray-700" />
              <span className="text-sm text-gray-500">Pati Patni Aur Woh Do — Streaming Everywhere</span>
              <span className="h-1 w-1 rounded-full bg-gray-700" />
              <span className="text-sm text-gray-500">Guru Randhawa — Qeher Trending #1</span>
              <span className="h-1 w-1 rounded-full bg-gray-700" />
              <span className="text-sm text-gray-500">Musafir Cafe — Musical Hit of the Year</span>
            </div>
          ))}
        </div>
      </div>

      {/* New Releases */}
      <section className="relative z-10 py-28 md:py-36">
        <div className="mx-auto max-w-[1440px] px-8 md:px-12 lg:px-16">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-brand/70">Latest</span>
              <h2 className="mt-2 font-display text-4xl font-bold italic leading-tight text-white md:text-5xl">
                New Releases
              </h2>
            </div>
            <Link
              href="/music"
              className="hidden font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-white md:block"
            >
              View All &rarr;
            </Link>
          </div>

          <div
            className="scrollbar-hide flex gap-5 overflow-x-auto pb-4 md:gap-6"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {featuredAlbums.map((album) => (
              <Link
                key={album.title}
                href="/music"
                className="group w-[200px] shrink-0 md:w-[240px]"
              >
                <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-dark-card">
                  <img
                    src={album.img}
                    alt={album.title}
                    className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/30" />
                  <div className="absolute bottom-4 left-4 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-sm">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Listen Now
                    </span>
                  </div>
                  <div className="absolute right-3 top-3 rounded-full bg-dark-base/70 px-2.5 py-1 font-mono text-[10px] text-gray-400 backdrop-blur-sm">
                    {album.year}
                  </div>
                </div>
                <h3 className="truncate text-base font-semibold text-white">{album.title}</h3>
                <p className="truncate text-sm text-gray-500">{album.artist}</p>
              </Link>
            ))}
          </div>

          <div className="mt-8 md:hidden">
            <Link href="/music" className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
              View All &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Videos */}
      <section className="relative z-10 border-t border-dark-border bg-dark-surface/30 py-28 md:py-36">
        <div className="mx-auto max-w-[1440px] px-8 md:px-12 lg:px-16">
          <div className="mb-14 flex items-end justify-between">
            <div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-brand/70">Watch</span>
              <h2 className="mt-2 font-display text-4xl font-bold italic leading-tight text-white md:text-5xl">
                Latest Videos
              </h2>
            </div>
            <Link
              href="/videos"
              className="hidden font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-gray-500 transition-colors hover:text-white md:block"
            >
              View All &rarr;
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {latestVideos.map((video, i) => (
              <a
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-video overflow-hidden rounded-2xl bg-dark-card"
              >
                <img
                  src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                  alt={video.title}
                  className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:saturate-[1.2]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 group-hover:opacity-100">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand shadow-[0_0_40px_rgba(239,26,38,0.3)] transition-all duration-300 group-hover:scale-110">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-sm font-semibold text-white md:text-base">{video.title}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-gray-400">{video.views} views</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="relative z-10 border-t border-dark-border py-16">
        <div className="mx-auto max-w-[1440px] px-8 md:px-12 lg:px-16">
          <div className="grid grid-cols-3 gap-8 text-center md:gap-16">
            {[
              { value: "300M+", label: "YouTube Subscribers" },
              { value: "35K+", label: "Music Titles" },
              { value: "2000+", label: "Video Titles" },
            ].map((s) => (
              <div key={s.label}>
                <span className="font-display text-3xl font-bold italic text-white md:text-5xl">
                  {s.value}
                </span>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-gray-600">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 border-t border-dark-border bg-dark-surface/30 py-28 md:py-36">
        <div className="mx-auto max-w-[1440px] px-8 text-center md:px-12 lg:px-16">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-brand/70">
            Get in Touch
          </span>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold italic leading-tight text-white md:text-5xl">
            Want to work with the biggest name in Indian music?
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-gray-500">
            For partnerships, licensing, publishing, and all business inquiries.
          </p>
          <Link
            href="/about"
            className="mt-10 inline-flex items-center gap-2 rounded-full border border-gray-700 px-8 py-3.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-gray-400 hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
