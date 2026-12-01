"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type HeroSlide = {
  src: string;
  alt: string;
  position?: string; // CSS object-position, e.g. "50% 62%"
};

const INTERVAL_MS = 6000;

// Background photos that slowly cross-fade. Stays on the first photo for
// visitors who prefer reduced motion, and pauses while the tab is hidden.
export function HeroSlideshow({ slides }: { slides: HeroSlide[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent((i) => (i + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      {slides.map((slide, i) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={i === 0 ? slide.alt : ""}
          aria-hidden={i === 0 ? undefined : true}
          fill
          priority={i === 0}
          sizes="100vw"
          style={{ objectPosition: slide.position ?? "50% 50%" }}
          className={`object-cover transition-opacity duration-[1500ms] ease-in-out motion-reduce:transition-none ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </>
  );
}
