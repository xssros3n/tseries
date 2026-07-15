"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const artists = [
  {
    name: "Arijit Singh",
    subtitle: "The Voice of a Generation",
    image:
      "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg",
  },
  {
    name: "Neha Kakkar",
    subtitle: "Queen of Hearts",
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg",
  },
  {
    name: "Badshah",
    subtitle: "King of the Streets",
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg",
  },
  {
    name: "Jubin Nautiyal",
    subtitle: "Melody Incarnate",
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg",
  },
  {
    name: "Dhvani Bhanushali",
    subtitle: "The Rising Star",
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg",
  },
  {
    name: "Akhil",
    subtitle: "Punjab&apos;s Finest",
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-23414.jpg",
  },
];

function splitText(el: HTMLElement) {
  const text = el.textContent || "";
  el.textContent = "";
  el.style.display = "inline-block";
  el.style.whiteSpace = "nowrap";
  Array.from(text).forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    span.style.display = "inline-block";
    el.appendChild(span);
  });
}

export default function ArtistsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const panels = panelRefs.current;
    const total = panels.length;

    const ctx = gsap.context(() => {
      const intro = panels[0];
      const artPanels = panels.slice(1);

      const introTexts = intro?.querySelectorAll(".artists-intro__word");
      if (introTexts?.length) {
        gsap.set(introTexts, { y: 80, opacity: 0 });
      }
      if (introTexts?.length) {
        gsap.to(introTexts, {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          ease: "power4.out",
          duration: 1.2,
          scrollTrigger: {
            trigger: intro,
            start: "left 60%",
            end: "left 40%",
            scrub: 1.5,
          },
        });
      }

      gsap.to(track, {
        x: () => `-${(total - 1) * 100}vw`,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.2,
          start: "top top",
          end: `+=${total * 110}%`,
          invalidateOnRefresh: true,
        },
      });

      artPanels.forEach((panel, i) => {
        const img = panel.querySelector(".artist-img") as HTMLElement;
        const nameEl = panel.querySelector(".artist-name") as HTMLElement;
        const counter = panel.querySelector(".artist-counter") as HTMLElement;
        const subtitle = panel.querySelector(
          ".artist-subtitle"
        ) as HTMLElement;

        if (img) {
          gsap.set(img, {
            clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
          });
          gsap.to(img, {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            ease: "cubic-bezier(0.76, 0, 0.24, 1)",
            duration: 1.6,
            scrollTrigger: {
              trigger: panel,
              start: "left 70%",
              end: "left 30%",
              scrub: 1.5,
            },
          });
        }

        if (nameEl) {
          splitText(nameEl);
          const chars = nameEl.querySelectorAll("span");
          gsap.set(chars, { y: 80, opacity: 0, rotateX: -60 });
          gsap.to(chars, {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.03,
            ease: "power4.out",
            duration: 0.8,
            scrollTrigger: {
              trigger: panel,
              start: "left 65%",
              end: "left 25%",
              scrub: 1.5,
            },
          });
        }

        if (counter) {
          gsap.set(counter, { opacity: 0 });
          gsap.to(counter, {
            opacity: 1,
            duration: 0.6,
            scrollTrigger: {
              trigger: panel,
              start: "left 70%",
              end: "left 40%",
              scrub: 1.5,
            },
          });
        }

        if (subtitle) {
          gsap.set(subtitle, { y: 40, opacity: 0 });
          gsap.to(subtitle, {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: panel,
              start: "left 60%",
              end: "left 20%",
              scrub: 1.5,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="artists-section" ref={sectionRef}>
      <div className="artists-track" ref={trackRef}>
        <div
          className="artists-panel artists-intro"
          ref={(el) => {
            if (el) panelRefs.current[0] = el;
          }}
        >
          <div className="artists-intro__content">
            <p className="artists-intro__label">FEATURED</p>
            <h2 className="artists-intro__heading">
              <span className="artists-intro__word">Artists</span>
              <span className="artists-intro__word">&amp;</span>
              <span className="artists-intro__word">Icons</span>
            </h2>
            <p className="artists-intro__desc">
              The voices that define the sound of a billion stories.
            </p>
          </div>
        </div>

        {artists.map((artist, i) => (
          <div
            className="artists-panel"
            key={artist.name}
            ref={(el) => {
              if (el) panelRefs.current[i + 1] = el;
            }}
          >
            <div className="artist-layout">
              <div className="artist-info">
                <div className="artist-counter">
                  {(i + 1).toString().padStart(2, "0")}
                </div>
                <h3 className="artist-name">{artist.name}</h3>
                <p className="artist-subtitle">{artist.subtitle}</p>
              </div>
              <div className="artist-visual">
                <div className="artist-img-border" />
                <div
                  className="artist-img"
                  style={{ backgroundImage: `url(${artist.image})` }}
                />
              </div>
            </div>
          </div>
        ))}

        <div
          className="artists-panel artists-outro"
          ref={(el) => {
            if (el) panelRefs.current[artists.length + 1] = el;
          }}
        >
          <div className="artists-outro__content">
            <p className="artists-outro__label">T-SERIES</p>
            <h2 className="artists-outro__heading">
              The Sound of a Billion Stories
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
