"use client";

import { useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";

export default function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const overlayRef = useRef<HTMLDivElement>(null);
  const isTransitioning = useRef(false);
  const isFirstRender = useRef(true);

  useEffect(() => {
    gsap.set(overlayRef.current, {
      display: "none",
      pointerEvents: "none",
      clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
    });
  }, []);

  const animateIn = useCallback(
    (url: string) =>
      new Promise<void>((resolve) => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (reduced) {
          resolve();
          return;
        }
        isTransitioning.current = true;

        gsap
          .timeline({
            onComplete: () => resolve(),
          })
          .set(overlayRef.current, {
            display: "block",
            pointerEvents: "auto",
            clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
          })
          .to(overlayRef.current, {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            duration: 0.65,
            ease: "cubic-bezier(0.76, 0, 0.24, 1)",
          });
      }),
    []
  );

  const animateOut = useCallback(() => {
    const el = overlayRef.current;
    if (!el) return;
    isTransitioning.current = false;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      gsap.set(el, {
        display: "none",
        pointerEvents: "none",
        clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
      });
      return;
    }
    gsap.fromTo(
      el,
      { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" },
      {
        clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
        duration: 0.65,
        ease: "cubic-bezier(0.76, 0, 0.24, 1)",
        onComplete: () => {
          gsap.set(el, { display: "none", pointerEvents: "none" });
        },
      }
    );
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    animateOut();
  }, [pathname, animateOut]);

  useEffect(() => {
    const handleClick = async (e: MouseEvent) => {
      if (isTransitioning.current) return;
      const link = (e.target as HTMLElement).closest("a");
      if (!link) return;

      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("http") ||
        href.startsWith("#") ||
        href.startsWith("mailto:")
      )
        return;

      const isExternal =
        link.getAttribute("target") === "_blank" ||
        link.getAttribute("rel")?.includes("external");
      if (isExternal) return;

      e.preventDefault();
      e.stopPropagation();

      await animateIn(href);
      router.push(href);
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router, animateIn]);

  return (
    <div
      ref={overlayRef}
      className="page-transition-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "#ef1a26",
        willChange: "clip-path",
      }}
    />
  );
}
