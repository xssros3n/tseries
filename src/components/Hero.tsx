"use client";

import { useEffect, useRef } from "react";
import { Play, CaretDown } from "phosphor-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 3;
      const y = (e.clientY / window.innerHeight - 0.5) * 3;
      hero.style.setProperty("--px", `${x}px`);
      hero.style.setProperty("--py", `${y}px`);
    };
    window.addEventListener("mousemove", handleMouseMove);

    const content = contentRef.current;
    if (content) {
      const children = content.children;
      Array.from(children).forEach((el, i) => {
        (el as HTMLElement).style.opacity = "0";
        (el as HTMLElement).style.transform = "translateY(30px)";
        setTimeout(() => {
          (el as HTMLElement).style.transition =
            "all 0.9s cubic-bezier(0.16, 1, 0.3, 1)";
          (el as HTMLElement).style.opacity = "1";
          (el as HTMLElement).style.transform = "translateY(0)";
        }, 400 + i * 150);
      });
    }

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative z-10 flex min-h-screen items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://i.ytimg.com/vi/zAEA3h529ZU/maxresdefault.jpg"
          alt=""
          className="h-full w-full object-cover"
          style={{
            filter: "brightness(0.3) saturate(1.3)",
            transform:
              "translate(calc(var(--px, 0) * -0.5), calc(var(--py, 0) * -0.5)) scale(1.08)",
            transition: "transform 0.15s ease-out",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-base/95 via-dark-base/70 to-dark-base/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-base via-dark-base/30 to-transparent" />
      </div>

      {/* Ambient red glow */}
      <div
        className="absolute -left-40 top-1/3 h-[500px] w-[500px] -translate-y-1/2 rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(239,26,38,0.4) 0%, transparent 70%)",
          transform: "translate(calc(var(--px, 0) * 0.3), calc(var(--py, 0) * 0.3))",
          transition: "transform 0.15s ease-out",
        }}
      />

      {/* Content */}
      <div className="mx-auto w-full max-w-[1440px] px-8 pb-32 pt-32 md:px-12 lg:px-16">
        <div ref={contentRef} className="max-w-3xl">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-brand">
              India&apos;s Biggest Music Label
            </span>
          

          <h1 className="font-display text-[clamp(2.8rem,9vw,7.5rem)] font-bold italic leading-[0.95] tracking-tight text-white">
            The Rhythm
            <br />
            <span className="not-italic text-brand">of India</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg">
            From Bollywood blockbusters to regional chartbusters — 
            entertaining billions across the globe for over four decades.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/music"
              className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition-all duration-500 hover:bg-brand-dark hover:shadow-[0_0_40px_rgba(239,26,38,0.25)]"
            >
              <Play size={18} weight="fill" />
              Explore Music
            </a>
            <a
              href="/videos"
              className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-8 py-3.5 text-sm font-medium text-gray-400 transition-all duration-300 hover:border-gray-400 hover:text-white"
            >
              Watch Videos
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-8 md:gap-12">
            {[
              { value: "300M+", label: "YouTube Subs" },
              { value: "35K+", label: "Audio Titles" },
              { value: "43", label: "Years Legacy" },
            ].map((stat) => (
              <div key={stat.label}>
                <span className="font-display text-3xl font-bold italic text-white md:text-4xl">
                  {stat.value}
                </span>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-gray-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.3em] text-gray-600">
            Scroll
          </span>
          <CaretDown size={16} className="text-gray-600" />
        </div>
      </div>
    </section>
  );
}
