"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import { BackToTop } from "@/components/layouts/back-to-top";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function SmoothScroll() {
  const activeScroll = useRef<Lenis | null>(null);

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

        activeScroll.current = lenis;
        lenis.on("scroll", update);
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
          activeScroll.current = null;
        };
      },
    );
    return () => media.revert();
  }, []);

  function returnToTop() {
    document.getElementById("main-content")?.focus({ preventScroll: true });
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (activeScroll.current && !reducedMotion) {
      activeScroll.current.scrollTo(0, {
        duration: 1.05,
        easing: (t) => 1 - (1 - t) ** 3,
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth",
      });
    }
  }

  return <BackToTop onReturn={returnToTop} />;
}
