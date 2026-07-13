"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const screenRef = useRef<HTMLDivElement>(null);
  const counter3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const counter3 = counter3Ref.current;
    if (!counter3) return;

    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 10; j++) {
        const div = document.createElement("div");
        div.className = "num";
        div.textContent = String(j);
        counter3.appendChild(div);
      }
    }
    const finalDiv = document.createElement("div");
    finalDiv.className = "num";
    finalDiv.textContent = "0";
    counter3.appendChild(finalDiv);

    function animate(counter: Element, duration: number, delay = 0) {
      const numHeight = counter.querySelector(".num")?.clientHeight || 100;
      const totalDistance =
        (counter.querySelectorAll(".num").length - 1) * numHeight;
      gsap.to(counter, {
        y: -totalDistance,
        duration,
        delay,
        ease: "power2.inOut",
      });
    }

    animate(counter3, 5);
    animate(document.querySelector(".counter-2")!, 6);
    animate(document.querySelector(".counter-1")!, 2, 4);

    const tl = gsap.timeline();

    tl.to(".digit", {
      top: "-150px",
      stagger: { amount: 0.25 },
      duration: 1,
      ease: "power4.inOut",
    })
    .from(".loader-1", { width: 0, duration: 6, ease: "power2.inOut" }, 0)
    .from(".loader-2", { width: 0, delay: 1.9, duration: 2, ease: "power2.inOut" }, 0)
    .to(".loader", { background: "none", duration: 0.1 }, 6)
    .to(".loader-1", { x: 50, y: -50, duration: 0.5 }, 6)
    .to(".loader-2", { rotate: 90, x: -100, y: 25, duration: 0.5 }, 6)
    .to(".loader", { scale: 40, duration: 1, ease: "power2.inOut" }, 7)
    .to(".loader", { rotate: 45, y: 500, x: 2000, duration: 1, ease: "power2.inOut" }, 7)
    .to(".loading-screen", { opacity: 0, duration: 0.5, ease: "power1.inOut" }, 7.5);
  }, []);

  return (
    <div className="loading-screen" ref={screenRef}>
      <div className="loader">
        <div className="loader-1 bar" />
        <div className="loader-2 bar" />
      </div>
      <div className="counter">
        <div className="counter-1 digit">
          <div className="num">0</div>
          <div className="num num1offset1">1</div>
        </div>
        <div className="counter-2 digit">
          <div className="num">0</div>
          <div className="num num1offset2">1</div>
          <div className="num">2</div>
          <div className="num">3</div>
          <div className="num">4</div>
          <div className="num">5</div>
          <div className="num">6</div>
          <div className="num">7</div>
          <div className="num">8</div>
          <div className="num">9</div>
          <div className="num">0</div>
        </div>
        <div className="counter-3 digit" ref={counter3Ref}>
          <div className="num">0</div>
        </div>
      </div>
    </div>
  );
}
