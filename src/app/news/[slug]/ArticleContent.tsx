"use client";

import { useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { articles } from "@/data/news";

export default function ArticleContent() {
  const params = useParams();
  const slug = params.slug as string;
  const article = articles[slug];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!article) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const img = sectionRef.current?.querySelector(".article-hero__img") as HTMLElement;
      const meta = sectionRef.current?.querySelector(".article-hero__meta");
      const title = sectionRef.current?.querySelector(".article-hero__title");
      const content = sectionRef.current?.querySelector(".article-content");

      if (img) {
        gsap.set(img, { clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" });
        gsap.to(img, {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          ease: "cubic-bezier(0.76, 0, 0.24, 1)",
          duration: 1.6,
          scrollTrigger: { trigger: img, start: "top 85%", end: "top 45%", scrub: 1.2 },
        });
      }

      if (meta) {
        gsap.from(meta, { y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: meta, start: "top 80%", scrub: 1 } });
      }
      if (title) {
        gsap.from(title, { y: 60, opacity: 0, duration: 1.2, scrollTrigger: { trigger: title, start: "top 80%", scrub: 1 } });
      }
      if (content) {
        gsap.from(content, { y: 40, opacity: 0, duration: 1, delay: 0.3, scrollTrigger: { trigger: content, start: "top 80%", scrub: 1 } });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [article]);

  if (!article) {
    return (
      <main className="article-404" style={{ background: "#030303", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: "1rem", padding: "2rem" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontStyle: "italic", color: "#fff", fontSize: "2rem" }}>Article Not Found</h1>
        <Link href="/news" style={{ fontFamily: "var(--font-mono)", color: "#ef1a26", fontSize: "0.85rem" }}>&larr; Back to News</Link>
      </main>
    );
  }

  const related = Object.entries(articles)
    .filter(([key]) => key !== slug)
    .slice(0, 3);

  return (
    <main ref={sectionRef} className="article-page">
      <div className="article-back">
        <Link href="/news">&larr; Back to News</Link>
      </div>

      <article className="article-hero">
        <div className="article-hero__img-wrapper">
          <div className="article-hero__img" style={{ backgroundImage: `url(${article.image})` }} />
        </div>
        <div className="article-hero__content">
          <div className="article-hero__meta">
            <span className="article-hero__category">{article.category}</span>
            <span className="article-hero__date">{article.date}</span>
          </div>
          <h1 className="article-hero__title">{article.title}</h1>
        </div>
      </article>

      <div className="article-body">
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>

      <div className="article-related">
        <h2 className="article-related__title">More Stories</h2>
        <div className="article-related__grid">
          {related.map(([key, data]) => (
            <Link href={`/news/${key}`} className="article-related__card" key={key}>
              <div className="article-related__img" style={{ backgroundImage: `url(${data.image})` }} />
              <div className="article-related__info">
                <span className="article-related__category">{data.category}</span>
                <h3 className="article-related__headline">{data.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
