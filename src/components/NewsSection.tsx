"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { articles } from "@/data/news";

interface NewsItem {
  id: string;
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  featured?: boolean;
}

const categories = ["All", "Box Office", "Exclusive", "Cinema", "Industry", "Interview"];

const dateMap: Record<string, string> = {
  "dhamaal-4-worldwide-box-office": "Jul 14, 2026",
  "dada-release-may-14-2027": "Jul 9, 2026",
  "exclusive-dhamaal-4-preponed": "Jun 12, 2026",
  "box-office-estimate-pati-patni": "May 16, 2026",
  "exclusive-tseries-jungle-trailer": "Apr 30, 2026",
  "ayushmann-khurrana-pati-patni": "Apr 29, 2026",
  "operation-sindoor-anniversary": "Apr 23, 2026",
  "nora-fatehi-sajan-re": "Apr 20, 2026",
  "tseries-fraud-alert": "Apr 18, 2026",
  "border-2-update": "Apr 12, 2026",
  "baaghi-4-box-office": "Mar 28, 2026",
  "tseries-milestone-billion-views": "Mar 15, 2026",
};

const allNews: NewsItem[] = Object.entries(articles).map(([slug, data], i) => ({
  id: `news-${i + 1}`,
  slug,
  category: data.category,
  date: dateMap[slug] || data.date.split(",")[0].trim(),
  title: data.title,
  excerpt: data.content.replace(/<br><br>/g, " ").slice(0, 160) + "...",
  image: data.image,
  featured: i === 0,
}));

const tickerItems = allNews.map((n) => n.title);

function formatDate() {
  const d = new Date();
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function NewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [filteredNews, setFilteredNews] = useState(allNews);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const heroTitle = section.querySelector(".news-hero__title");
      const heroDesc = section.querySelector(".news-hero__desc");
      const heroBar = section.querySelector(".news-hero__bar");

      if (heroBar) {
        gsap.from(heroBar, {
          width: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 40%",
            scrub: 1.2,
          },
        });
      }

      if (heroTitle) {
        gsap.from(heroTitle, {
          y: 80,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 40%",
            scrub: 1.2,
          },
        });
      }

      if (heroDesc) {
        gsap.from(heroDesc, {
          y: 40,
          opacity: 0,
          duration: 1,
          delay: 0.3,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 40%",
            scrub: 1.2,
          },
        });
      }

      const cards = section.querySelectorAll(".news-card");
      cards.forEach((card) => {
        const img = card.querySelector(".news-card__img") as HTMLElement;
        const body = card.querySelector(".news-card__body") as HTMLElement;

        if (img) {
          gsap.set(img, {
            clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
          });
          gsap.to(img, {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            ease: "cubic-bezier(0.76, 0, 0.24, 1)",
            duration: 1.4,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 45%",
              scrub: 1.2,
            },
          });
        }

        if (body) {
          gsap.set(body, { y: 40, opacity: 0 });
          gsap.to(body, {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: 0.2,
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              end: "top 40%",
              scrub: 1.2,
            },
          });
        }
      });

      const cta = section.querySelector(".news-cta");
      if (cta) {
        gsap.from(cta, {
          y: 60,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: cta,
            start: "top 85%",
            end: "top 55%",
            scrub: 1.2,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    setFilteredNews(
      activeCategory === "All"
        ? allNews
        : allNews.filter((n) => n.category === activeCategory)
    );
  }, [activeCategory]);

  const featured = filteredNews.find((n) => n.featured);
  const rest = filteredNews.filter((n) => !n.featured);

  return (
    <section className="news-page" ref={sectionRef}>
      {/* ─── Hero ─── */}
      <div className="news-hero">
        <div className="news-hero__bg" />
        <div className="news-hero__content">
          <span className="news-hero__bar" />
          <div className="news-hero__top">
           
            <span className="news-hero__date">{formatDate()}</span>
          </div>
          <h1 className="news-hero__title">
            <span>Latest</span>
            <span>News</span>
          </h1>
          <p className="news-hero__desc">
            Inside T-Series — box office records, exclusive launches, and
            industry-defining moments from the world of entertainment.
          </p>
        </div>
      </div>

      {/* ─── Trending Ticker ─── */}
      <div className="news-ticker">
        <div className="news-ticker__label">Trending</div>
        <div className="news-ticker__track-wrapper">
          <div className="news-ticker__track" ref={tickerRef}>
            {[...tickerItems, ...tickerItems, ...tickerItems].map(
              (item, i) => (
                <span className="news-ticker__item" key={i}>
                  {item}
                  <span className="news-ticker__sep" />
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* ─── Filters ─── */}
      <div className="news-filters">
        <div className="news-filters__inner">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`news-filters__btn ${
                activeCategory === cat ? "is-active" : ""
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Content ─── */}
      <div className="news-container">
        {featured && (
          <article className="news-card news-card--featured">
            <Link
              href={`/news/${featured.slug}`}
              className="news-card__link"
            >
              <div className="news-card__img-wrapper">
                <div
                  className="news-card__img"
                  style={{ backgroundImage: `url(${featured.image})` }}
                />
                <div className="news-card__overlay" />
              </div>
              <div className="news-card__body news-card__body--featured">
                <div className="news-card__meta">
                  <span className="news-card__category">
                    {featured.category}
                  </span>
                  <span className="news-card__date">{featured.date}</span>
                </div>
                <h3 className="news-card__title">{featured.title}</h3>
                <p className="news-card__excerpt">{featured.excerpt}</p>
                <span className="news-card__readmore">
                  Read Story &rarr;
                </span>
              </div>
            </Link>
          </article>
        )}

        {rest.length === 0 && (
          <div className="news-empty">
            <p>No stories found in this category.</p>
          </div>
        )}

        {rest.length > 0 && (
          <div className="news-grid">
            {rest.map((item) => (
              <article className="news-card" key={item.id}>
                <Link
                  href={`/news/${item.slug}`}
                  className="news-card__link"
                >
                  <div className="news-card__img-wrapper">
                    <div
                      className="news-card__img"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="news-card__overlay" />
                  </div>
                  <div className="news-card__body">
                    <div className="news-card__meta">
                      <span className="news-card__category">
                        {item.category}
                      </span>
                      <span className="news-card__date">{item.date}</span>
                    </div>
                    <h3 className="news-card__title">{item.title}</h3>
                    <p className="news-card__excerpt">{item.excerpt}</p>
                    <span className="news-card__readmore">
                      Read Story &rarr;
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* ─── CTA ─── */}
      <div className="news-cta">
        <div className="news-cta__inner">
          <span className="news-cta__accent" />
          <h2 className="news-cta__title">Stay in the Loop</h2>
          <p className="news-cta__desc">
            Get the latest T-Series news, box office updates, and exclusive
            stories delivered to your inbox.
          </p>
          <form
            className="news-cta__form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="news-cta__input"
            />
            <button type="submit" className="news-cta__btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
