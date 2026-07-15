"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const artists = [
  {
    name: "Arijit Singh",
    subtitle: "The Voice of a Generation",
    genre: "Playback Singer \u00B7 Music Composer",
    bio: "With a voice that has defined romantic music for over a decade, Arijit Singh remains the most-streamed Indian artist globally, with billions of plays across every platform.",
    stats: { Songs: "500+", Awards: "6x Filmfare", Streams: "Billions" },
    image:
      "https://www.tseries.com/assets/album/images/180_180/SFCD-1-2841.jpg",
  },
  {
    name: "Neha Kakkar",
    subtitle: "Queen of Hearts",
    genre: "Playback Singer \u00B7 Performer",
    bio: "The undisputed queen of party anthems and romantic ballads, Neha Kakkar's infectious energy and vocal versatility have made her one of India's most beloved performers.",
    stats: { Songs: "300+", Awards: "4x Filmfare", Followers: "80M+" },
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-19927.jpg",
  },
  {
    name: "Badshah",
    subtitle: "King of the Streets",
    genre: "Rapper \u00B7 Music Producer",
    bio: "The architect of India's hip-hop revolution, Badshah has transformed the sound of popular music with his genre-defining beats and razor-sharp lyrics.",
    stats: { Songs: "200+", Awards: "3x Filmfare", Streams: "Billions" },
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-23665.jpg",
  },
  {
    name: "Jubin Nautiyal",
    subtitle: "Melody Incarnate",
    genre: "Playback Singer \u00B7 Live Performer",
    bio: "A voice that bridges tradition and modernity, Jubin Nautiyal's soulful renditions have made him the首选 choice for India's most memorable cinematic moments.",
    stats: { Songs: "150+", Awards: "2x Filmfare", Concerts: "500+" },
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-23626.jpg",
  },
  {
    name: "Dhvani Bhanushali",
    subtitle: "The Rising Star",
    genre: "Playback Singer \u00B7 Performer",
    bio: "From viral sensations to chart-topping hits, Dhvani Bhanushali has become the voice of a new generation, redefining what it means to be a modern Indian artist.",
    stats: { Songs: "50+", Awards: "1x Filmfare", Streams: "500M+" },
    image:
      "https://www.tseries.com/assets/album/images/180_180/SCIDG-23608.jpg",
  },
  {
    name: "Akhil",
    subtitle: "Punjab's Finest",
    genre: "Singer \u00B7 Songwriter",
    bio: "The heartbeat of modern Punjabi music, Akhil has crafted an authentic sound that resonates from the villages of Punjab to the global stage.",
    stats: { Songs: "80+", Views: "1B+", Fans: "30M+" },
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

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".artists-panel", section);
      const total = panels.length;
      if (total < 2) return;

      gsap.to(track, {
        y: () => `-${(total - 1) * 70}vh`,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1.5,
          start: "top top",
          end: `+=${total * 150}%`,
          invalidateOnRefresh: true,
        },
      });

      panels.forEach((panel, i) => {
        if (i === 0) {
          const introTexts = panel.querySelectorAll(".artists-intro__word, .artists-intro__amp");
          const introDesc = panel.querySelector(".artists-intro__desc");
          const introLabel = panel.querySelector(".artists-intro__label");
          if (introTexts?.length) {
            gsap.set(introTexts, { y: 80, opacity: 0 });
            gsap.to(introTexts, {
              y: 0,
              opacity: 1,
              stagger: 0.15,
              ease: "power4.out",
              duration: 1.2,
              scrollTrigger: {
                trigger: panel,
                start: "top 80%",
                end: "top 30%",
                scrub: 1.5,
              },
            });
          }
          if (introLabel) {
            gsap.set(introLabel, { y: 30, opacity: 0 });
            gsap.to(introLabel, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              scrollTrigger: {
                trigger: panel,
                start: "top 85%",
                end: "top 45%",
                scrub: 1.5,
              },
            });
          }
          if (introDesc) {
            gsap.set(introDesc, { y: 30, opacity: 0 });
            gsap.to(introDesc, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              scrollTrigger: {
                trigger: panel,
                start: "top 75%",
                end: "top 35%",
                scrub: 1.5,
              },
            });
          }
          return;
        }

        if (i === panels.length - 1) {
          const outroLabel = panel.querySelector(".artists-outro__label");
          const outroHeading = panel.querySelector(".artists-outro__heading");
          if (outroLabel) {
            gsap.set(outroLabel, { y: 30, opacity: 0 });
            gsap.to(outroLabel, {
              y: 0,
              opacity: 1,
              duration: 0.8,
              scrollTrigger: {
                trigger: panel,
                start: "top 80%",
                end: "top 40%",
                scrub: 1.5,
              },
            });
          }
          if (outroHeading) {
            gsap.set(outroHeading, { y: 40, opacity: 0 });
            gsap.to(outroHeading, {
              y: 0,
              opacity: 1,
              duration: 1,
              scrollTrigger: {
                trigger: panel,
                start: "top 75%",
                end: "top 30%",
                scrub: 1.5,
              },
            });
          }
          return;
        }

        const layout = panel.querySelector(".artist-layout") as HTMLElement;
        const img = panel.querySelector(".artist-img") as HTMLElement;
        const nameEl = panel.querySelector(".artist-name") as HTMLElement;
        const counter = panel.querySelector(".artist-counter") as HTMLElement;
        const subtitle = panel.querySelector(".artist-subtitle") as HTMLElement;
        const bio = panel.querySelector(".artist-bio") as HTMLElement;
        const genre = panel.querySelector(".artist-genre") as HTMLElement;
        const stats = panel.querySelectorAll(".artist-stat");

        if (layout) {
          gsap.set(layout, { scale: 0.9, opacity: 0.6 });
          gsap.to(layout, {
            scale: 1,
            opacity: 1,
            ease: "power3.out",
            duration: 1.4,
            scrollTrigger: {
              trigger: panel,
              start: "top 80%",
              end: "top 30%",
              scrub: 1.5,
            },
          });
        }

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
              start: "top 70%",
              end: "top 30%",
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
              start: "top 75%",
              end: "top 35%",
              scrub: 1.5,
            },
          });
        }

        if (counter) {
          gsap.set(counter, { opacity: 0, x: -20 });
          gsap.to(counter, {
            opacity: 1,
            x: 0,
            duration: 0.6,
            scrollTrigger: {
              trigger: panel,
              start: "top 85%",
              end: "top 45%",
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
              start: "top 70%",
              end: "top 30%",
              scrub: 1.5,
            },
          });
        }

        if (genre) {
          gsap.set(genre, { y: 20, opacity: 0 });
          gsap.to(genre, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: panel,
              start: "top 68%",
              end: "top 28%",
              scrub: 1.5,
            },
          });
        }

        if (bio) {
          gsap.set(bio, { y: 30, opacity: 0 });
          gsap.to(bio, {
            y: 0,
            opacity: 1,
            duration: 1,
            scrollTrigger: {
              trigger: panel,
              start: "top 65%",
              end: "top 25%",
              scrub: 1.5,
            },
          });
        }

        if (stats.length) {
          gsap.set(stats, { y: 20, opacity: 0 });
          gsap.to(stats, {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            scrollTrigger: {
              trigger: panel,
              start: "top 60%",
              end: "top 20%",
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
        <div className="artists-panel artists-intro">
          <div className="artists-intro__content">
            <p className="artists-intro__label">FEATURED ARTISTS</p>
            <h2 className="artists-intro__heading">
              <span className="artists-intro__word">Artists</span>
              <span className="artists-intro__amp">&amp;</span>
              <span className="artists-intro__word">Icons</span>
            </h2>
            <p className="artists-intro__desc">
              The voices that define the sound of a billion stories.
            </p>
          </div>
        </div>

        {artists.map((artist, i) => (
          <div className="artists-panel" key={artist.name}>
            <div className="artist-layout">
              <div className="artist-info">
                <div className="artist-info__accent" />
                <div className="artist-counter">
                  {(i + 1).toString().padStart(2, "0")}
                </div>
                <h3 className="artist-name">{artist.name}</h3>
                <p className="artist-subtitle">{artist.subtitle}</p>
                <p className="artist-genre">{artist.genre}</p>
                <p className="artist-bio">{artist.bio}</p>
                <div className="artist-stats">
                  {Object.entries(artist.stats).map(([key, val]) => (
                    <div className="artist-stat" key={key}>
                      <span className="artist-stat__value">{val}</span>
                      <span className="artist-stat__label">{key}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="artist-visual">
                <div className="artist-visual__watermark">
                  {(i + 1).toString().padStart(2, "0")}
                </div>
                <div className="artist-img-border" />
                <div
                  className="artist-img"
                  style={{ backgroundImage: `url(${artist.image})` }}
                />
              </div>
            </div>
          </div>
        ))}

        <div className="artists-panel artists-outro">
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
