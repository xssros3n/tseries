"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

export default function CursorBubble() {
  useEffect(() => {
    const bubble = document.querySelector(".cursor-bubble");
    if (!bubble) return;

    const xTo = gsap.quickTo(bubble, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(bubble, "y", { duration: 0.5, ease: "power3" });

    let isHovering = false;
    gsap.set(bubble, { scale: 0, opacity: 0 });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX + 13);
      yTo(e.clientY - 43);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest(
        'a, button, [data-cursor="click"], .motion-card, .nav-social-icon, .footer-column a, .footer-social a'
      );
      if (target && !isHovering) {
        isHovering = true;
        bubble.textContent = "click";
        gsap.killTweensOf(bubble, "opacity,scale,rotation");
        gsap.to(bubble, {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1.7,
          delay: 0.1,
          ease: "elastic.out(1, 0.4)",
        });
      } else if (!target && isHovering) {
        isHovering = false;
        gsap.killTweensOf(bubble, "opacity,scale,rotation");
        gsap.to(bubble, {
          opacity: 0,
          scale: 0,
          rotation: -30,
          duration: 0.3,
          ease: "sine.inOut",
        });
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return <div className="cursor-bubble">click</div>;
}
