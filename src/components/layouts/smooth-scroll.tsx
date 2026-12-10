"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function SmoothScroll() {
  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (any-pointer: fine)",
      () => {
        const lenis = new Lenis({
          autoRaf: false,
          lerp: 0.085,
          anchors: { immediate: true },
          stopInertiaOnNavigate: true,
        });
        const update = () => ScrollTrigger.update();
        const tick = (seconds: number) => lenis.raf(seconds * 1000);

        lenis.on("scroll", update);
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      },
    );
    return () => media.revert();
  }, []);

  return null;
}
