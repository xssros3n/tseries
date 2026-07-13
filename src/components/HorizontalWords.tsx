"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function HorizontalWords() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="horizontal-words-section" ref={sectionRef}>
      <div className="horizontal-words__inner">
        <div className="horizontal-words__track" ref={trackRef}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="horizontal-words__text">
              T‑Series <span className="highlight">/</span> India&apos;s
              Biggest Music Label <span className="highlight">✦</span>
            </span>
          ))}
        </div>
      </div>
      <div className="horizontal-words__bottom">
        <p>
          From Bollywood blockbusters to regional sensations — every note,
          every beat, every story that moves a nation.
        </p>
      </div>
    </section>
  );
}
