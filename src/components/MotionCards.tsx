"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const cardData = [
  {
    bg: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg",
    labels: [
      { text: "350M+ Subscribers", className: "motion-card__label--red" },
    ],
  },
  {
    bg: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg",
    labels: [
      { text: "700K+ Songs", className: "motion-card__label--gold" },
    ],
  },
  {
    bg: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg",
    labels: [
      { text: "Top Artists", className: "motion-card__label--white" },
    ],
  },
  {
    bg: "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg",
    labels: [
      { text: "Global Reach", className: "motion-card__label--red" },
    ],
  },
];

export default function MotionCards() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const inertiaRef = useRef({ x: 0, y: 0, bx: 0, by: 0 });

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".motion-card", {
        scale: 0.8,
        opacity: 0,
        y: 60,
        rotate: (i) => (i % 2 === 0 ? -12 : 12),
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          end: "top 40%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const area = sectionRef.current?.querySelector(".motion-cards__area");
    if (!area) return;
    const i = inertiaRef.current;

    const handleMouseMove = (e: Event) => {
      const me = e as MouseEvent;
      const rect = area.getBoundingClientRect();
      i.bx = (me.clientX - rect.left) / rect.width - 0.5;
      i.by = (me.clientY - rect.top) / rect.height - 0.5;
    };

    const animateInertia = () => {
      i.x += (i.bx * 10 - i.x) * 0.1;
      i.y += (i.by * 10 - i.y) * 0.1;
      if (cardsRef.current) {
        gsap.set(cardsRef.current, { x: i.x, y: i.y });
      }
      requestAnimationFrame(animateInertia);
    };

    area.addEventListener("mousemove", handleMouseMove);
    const raf = requestAnimationFrame(animateInertia);

    return () => {
      area.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="motion-cards-section" ref={sectionRef}>
      <div className="motion-cards__heading">
        <h2 className="motion-cards__title">
          The World of <span className="brand-text">T‑Series</span>
        </h2>
        <p className="motion-cards__subtitle">
          Hover the cards to feel the rhythm — every pixel, every story.
        </p>
      </div>

      <div className="motion-cards__area">
        <div className="motion-cards__cards" ref={cardsRef}>
          {cardData.map((card, i) => (
            <div
              key={i}
              className={`motion-card motion-card--${i + 1}`}
              data-index={i}
            >
              <img
                src={card.bg}
                alt={`T-Series ${i}`}
                loading={i === 0 ? "eager" : "lazy"}
                draggable="false"
              />
              <div className="motion-card__floating-labels">
                {card.labels.map((label, li) => (
                  <span
                    key={li}
                    className={`motion-card__floating-label ${label.className}`}
                  >
                    {label.text}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
