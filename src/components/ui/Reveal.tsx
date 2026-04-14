"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: React.ReactNode;
  animation?: "fadeInLeft" | "fadeInRight" | "fadeInUp" | "fadeIn";
  delay?: number;
  duration?: number;
}

export const Reveal = ({
  children,
  animation = "fadeInUp",
  delay = 0,
  duration = 1,
}: RevealProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    let fromVars: gsap.TweenVars = { opacity: 0 };
    
    switch (animation) {
      case "fadeInLeft":
        fromVars.x = -50;
        break;
      case "fadeInRight":
        fromVars.x = 50;
        break;
      case "fadeInUp":
        fromVars.y = 50;
        break;
      default:
        break;
    }

    gsap.fromTo(
      el,
      fromVars,
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: duration,
        delay: delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );
  }, [animation, delay, duration]);

  return <div ref={elementRef} style={{ opacity: 0 }}>{children}</div>;
};
