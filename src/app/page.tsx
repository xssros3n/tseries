"use client";

import { useState, useEffect, useRef } from "react";
import HeroSection from "@/components/sections/HeroSection";
import MusicCarousel from "@/components/sections/MusicCarousel";
import TopTracks from "@/components/sections/TopTracks";
import VideoGrid from "@/components/sections/VideoGrid";
import ArtistsSection from "@/components/sections/ArtistsSection";
import UpcomingReleases from "@/components/sections/UpcomingReleases";
import NewsSection from "@/components/sections/NewsSection";
import AudioPlayer from "@/components/AudioPlayer";

export default function Home() {
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const gsapInitialized = useRef(false);

  useEffect(() => {
    if (gsapInitialized.current) return;
    gsapInitialized.current = true;

    const initGsap = async () => {
      try {
        const gsap = (await import("gsap")).default;
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");

        gsap.registerPlugin(ScrollTrigger);

        const sections = document.querySelectorAll(
          "[data-gsap-reveal]"
        );

        sections.forEach((section) => {
          const direction =
            (section as HTMLElement).dataset.gsapDirection || "up";

          const getVars = () => {
            switch (direction) {
              case "left":
                return { x: -60, opacity: 0 };
              case "right":
                return { x: 60, opacity: 0 };
              case "scale":
                return { scale: 0.9, opacity: 0 };
              default:
                return { y: 60, opacity: 0 };
            }
          };

          gsap.from(section, {
            ...getVars(),
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        });
      } catch {
        console.warn("GSAP not available");
      }
    };

    const initLenis = async () => {
      try {
        const Lenis = (await import("lenis")).default;
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          wheelMultiplier: 0.8,
        });

        const gsap = (await import("gsap")).default;
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");

        lenis.on("scroll", () => {
          ScrollTrigger.update();
        });

        const raf = (time: number) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      } catch {
        console.warn("Lenis not available");
      }
    };

    initLenis();
    const timer = setTimeout(() => initGsap(), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePlayTrack = (track: any) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleClosePlayer = () => {
    setCurrentTrack(null);
    setIsPlaying(false);
  };

  return (
    <>
      <HeroSection />

      <div className="relative z-10 overflow-hidden border-y border-dark-border bg-dark-surface/50 py-3 backdrop-blur-sm">
        <div className="flex animate-marquee whitespace-nowrap">
          <div className="flex shrink-0 items-center gap-12 px-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">● Trending</span>
            <span className="text-sm text-gray-400">Dhamaal 4 — Paisa Lao</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">Pati Patni Aur Woh Do — Dheeme Dheeme 2.0</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">Guru Randhawa — Qeher</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">Musafir Cafe — Kaafi Hai Na</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">PEDDI — Massa Massa</span>
          </div>
          <div className="flex shrink-0 items-center gap-12 px-6" aria-hidden="true">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-brand">● Trending</span>
            <span className="text-sm text-gray-400">Dhamaal 4 — Paisa Lao</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">Pati Patni Aur Woh Do — Dheeme Dheeme 2.0</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">Guru Randhawa — Qeher</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">Musafir Cafe — Kaafi Hai Na</span>
            <span className="h-1 w-1 rounded-full bg-gray-600" />
            <span className="text-sm text-gray-400">PEDDI — Massa Massa</span>
          </div>
        </div>
      </div>

      <div data-gsap-reveal data-gsap-direction="up">
        <MusicCarousel />
      </div>

      <div data-gsap-reveal data-gsap-direction="left">
        <TopTracks
          onPlayTrack={handlePlayTrack}
          currentTrack={currentTrack}
          isPlaying={isPlaying}
        />
      </div>

      <div data-gsap-reveal data-gsap-direction="scale">
        <VideoGrid />
      </div>

      <div data-gsap-reveal data-gsap-direction="up">
        <ArtistsSection />
      </div>

      <div data-gsap-reveal data-gsap-direction="right">
        <UpcomingReleases />
      </div>

      <div data-gsap-reveal data-gsap-direction="up">
        <NewsSection />
      </div>

      {currentTrack && (
        <AudioPlayer track={currentTrack} onClose={handleClosePlayer} />
      )}
    </>
  );
}
