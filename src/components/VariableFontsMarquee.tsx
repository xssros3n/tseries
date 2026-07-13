"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

const rows = [
  {
    id: "vm-1",
    items: [
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg" },
      { type: "text", text: "Music" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg" },
    ],
  },
  {
    id: "vm-2",
    items: [
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23414.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23482.jpg" },
      { type: "text", text: "Artists" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23384.jpg" },
    ],
  },
  {
    id: "vm-3",
    items: [
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23480.jpg" },
      { type: "text", text: "350M" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23420.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23376.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23408.jpg" },
    ],
  },
  {
    id: "vm-4",
    items: [
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg" },
      { type: "text", text: "Global" },
      { type: "img", src: "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg" },
    ],
  },
];

export default function VariableFontsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const containers = sectionRef.current?.querySelectorAll(".variable-marquee-container");
    if (!containers) return;

    const ctx = gsap.context(() => {
      containers.forEach((container, i) => {
        const track = container.querySelector(".variable-marquee-track") as HTMLElement;
        if (!track) return;

        const start = "0%";
        const end = i % 2 === 0 ? "10%" : "-15%";

        gsap.fromTo(
          track,
          { x: start },
          {
            x: end,
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "150% top",
              scrub: true,
            },
          }
        );

        const headings = track.querySelectorAll(".variable-marquee-item h1");
        headings.forEach((heading) => {
          const split = new SplitType(heading as HTMLElement, { types: "chars" });
          const chars = split.chars;
          if (!chars || chars.length === 0) return;

          const reverse = i % 2 !== 0;

          gsap.fromTo(
            chars,
            { fontWeight: 100 },
            {
              fontWeight: 900,
              duration: 1,
              ease: "none",
              stagger: { each: 0.35, from: reverse ? "start" : "end", ease: "linear" },
              scrollTrigger: {
                trigger: container,
                start: "50% bottom",
                end: "top top",
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="variable-marquee-section" ref={sectionRef}>
      {rows.map((row) => (
        <div className="variable-marquee-container" id={row.id} key={row.id}>
          <div className="variable-marquee-track">
            {row.items.map((item, i) => (
              <div
                key={i}
                className={`variable-marquee-item${item.type === "text" ? " with-text" : ""}`}
              >
                {item.type === "img" ? (
                  <img src={item.src} alt="" draggable="false" />
                ) : (
                  <h1>{item.text}</h1>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
