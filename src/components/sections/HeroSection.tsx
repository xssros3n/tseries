"use client";

import { useEffect, useRef } from "react";
import { Play } from "phosphor-react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 4;
      const y = (clientY / window.innerHeight - 0.5) * 4;
      container.style.setProperty("--mouse-x", `${x}px`);
      container.style.setProperty("--mouse-y", `${y}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);

    const els = container.querySelectorAll("[data-hero]");
    els.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = "0";
      htmlEl.style.transform = "translateY(30px)";
      setTimeout(() => {
        htmlEl.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
        htmlEl.style.opacity = "1";
        htmlEl.style.transform = "translateY(0)";
      }, 300 + i * 120);
    });

    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative z-10 flex min-h-screen items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://i.ytimg.com/vi/zAEA3h529ZU/maxresdefault.jpg)",
          filter: "brightness(0.35) saturate(1.2)",
          transform: "translate(var(--mouse-x, 0), var(--mouse-y, 0)) scale(1.05)",
          transition: "transform 0.15s ease-out",
        }}
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-dark-base via-dark-base/80 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-dark-base via-transparent to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-dark-base/40 via-transparent to-dark-base" />

      <div className="absolute inset-0 -z-10 opacity-30">
        <div
          className="absolute -inset-40"
          style={{
            background:
              "radial-gradient(circle at 30% 40%, rgba(239,26,38,0.3) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-6 pb-32 pt-32 md:px-12 lg:px-16">
        <div className="max-w-3xl">
          <div data-hero className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-widest text-brand">
              New Release
            </span>
          </div>

          <h1 data-hero className="font-display text-[clamp(3rem,10vw,8rem)] font-black leading-[0.9] tracking-tight text-white uppercase">
            India&apos;s
            <br />
            <span className="text-brand">No.1</span>
            <br />
            Music Label
          </h1>

          <p data-hero className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300 md:text-xl">
            From Bollywood blockbusters to regional chartbusters — T-Series brings the rhythm of India to the world.
          </p>

          <div data-hero className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#music"
              className="group inline-flex items-center gap-3 rounded-full bg-brand px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-brand-light hover:shadow-[0_0_30px_rgba(239,26,38,0.4)]"
            >
              <Play size={18} weight="fill" />
              Explore Music
            </a>
            <a
              href="#videos"
              className="inline-flex items-center gap-2 rounded-full border border-gray-600 px-8 py-3.5 text-sm font-medium text-gray-300 transition-all duration-300 hover:border-white hover:text-white"
            >
              Latest Videos
            </a>
          </div>

          <div data-hero className="mt-16 flex items-center gap-8 text-sm text-gray-500">
            <div>
              <span className="font-mono text-2xl font-bold text-white">300M+</span>
              <p className="mt-1 text-xs">YouTube Subscribers</p>
            </div>
            <div className="h-10 w-px bg-dark-border" />
            <div>
              <span className="font-mono text-2xl font-bold text-white">35K+</span>
              <p className="mt-1 text-xs">Audio Titles</p>
            </div>
            <div className="h-10 w-px bg-dark-border" />
            <div>
              <span className="font-mono text-2xl font-bold text-white">40+</span>
              <p className="mt-1 text-xs">Years Legacy</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-gray-500 to-transparent" />
        </div>
      </div>
    </section>
  );
}
