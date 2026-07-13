"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero__badge", { opacity: 0, y: 20, duration: 0.8 })
        .from(
          ".hero__line",
          { opacity: 0, y: 60, duration: 1 },
          "-=0.4"
        )
        .from(
          ".hero__sub",
          { opacity: 0, y: 30, duration: 0.8 },
          "-=0.6"
        )
        .from(
          ".hero__cta",
          { opacity: 0, y: 20, duration: 0.6, stagger: 0.1 },
          "-=0.4"
        )
        .from(
          ".hero__stats",
          { opacity: 0, y: 30, duration: 0.8 },
          "-=0.2"
        )
        .from(
          ".hero__scroll",
          { opacity: 0, y: 10, duration: 0.6 },
          "-=0.2"
        );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!bgRef.current || !glowRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      gsap.to(bgRef.current, { x, y, duration: 0.6, ease: "power2.out" });
      gsap.to(glowRef.current, { x: x * 0.5, y: y * 0.5, duration: 0.6, ease: "power2.out" });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="hero-section">
      <div className="hero-bg" ref={bgRef}>
        <img
          src="https://i.ytimg.com/vi/n90OVV69e9A/maxresdefault.jpg"
          alt=""
        />
      </div>
      <div className="hero-ambient-glow" ref={glowRef} />
      <div className="hero-overlay" />

      <div className="hero-content" ref={contentRef}>
        <div className="hero-text-wrapper">
          <div className="hero-badge hero__badge">
            <span className="hero-badge-text">India's Biggest Music Label</span>
          </div>

          <h1 className="hero-title hero__line">
            The Sound of<br />
            a <span className="brand-text">Billion</span> Stories
          </h1>

          <p className="hero-subtitle hero__sub">
            From timeless melodies to chart-topping hits — T-Series brings the
            rhythm of India to the world, across music, films, and digital
            entertainment.
          </p>

          <div className="hero-cta-group hero__cta">
            <a href="/music" className="hero-cta-primary">
              Explore Music
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="/videos" className="hero-cta-secondary">
              Watch Videos
            </a>
          </div>

          <div className="hero-stats hero__stats">
            <div className="hero-stat">
              <div className="hero-stat-value">350M+</div>
              <div className="hero-stat-label">Subscribers</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">300B+</div>
              <div className="hero-stat-label">Video Views</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">700K+</div>
              <div className="hero-stat-label">Songs Released</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator hero__scroll">
        <span>Scroll</span>
        <svg className="hero-scroll-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}
