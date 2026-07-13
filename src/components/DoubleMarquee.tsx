"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const images = [
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23414.jpg",
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg",
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23482.jpg",
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23384.jpg",
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23480.jpg",
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23420.jpg",
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23376.jpg",
  "https://www.tseries.com/assets/album/images/180_180/SCIDG-23408.jpg",
];

export default function DoubleMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const h2 = leftRef.current?.querySelector("h2");
      const p = leftRef.current?.querySelector("p");
      if (h2) {
        gsap.from(h2, {
          opacity: 0,
          x: -60,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        });
      }
      if (p) {
        gsap.from(p, {
          opacity: 0,
          x: -40,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="marquee-section" ref={sectionRef}>
      <div className="marquee-left" ref={leftRef}>
        <div className="marquee-text-container">
          <h2>
            Artists &amp; <span className="brand-text">Icons</span>
          </h2>
          <p>
            From legendary voices to tomorrow&apos;s superstars — meet the
            talent that makes T‑Series the heartbeat of Indian music.
          </p>
        </div>
      </div>

      <div className="marquee-right">
        <div className="marquee-column">
          <div className="marquee-track">
            {[...images.slice(0, 4), ...images.slice(0, 4)].map((src, i) => (
              <div className="marquee-item" key={i}>
                <img src={src} alt={`Artist ${i + 1}`} draggable="false" />
              </div>
            ))}
          </div>
        </div>
        <div className="marquee-column">
          <div className="marquee-track">
            {[...images.slice(4, 8), ...images.slice(4, 8)].map((src, i) => (
              <div className="marquee-item" key={i}>
                <img src={src} alt={`Artist ${i + 5}`} draggable="false" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
