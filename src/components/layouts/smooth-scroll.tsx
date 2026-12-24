"use client";

import type Lenis from "lenis";
import { useEffect } from "react";

/** Eases wheel scrolling with a mouse. Touch and reduced motion stay native. */
export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer: fine)",
    );
    let lenis: Lenis | null = null;
    let current = 0;

    async function sync() {
      const run = ++current;
      lenis?.destroy();
      lenis = null;
      if (!media.matches) return;
      // Loaded here so phones never download it.
      const { default: Scroller } = await import("lenis");
      if (run !== current) return;
      lenis = new Scroller({
        autoRaf: true,
        lerp: 0.12,
        anchors: { immediate: true },
        stopInertiaOnNavigate: true,
      });
    }

    sync();
    media.addEventListener("change", sync);
    return () => {
      current += 1;
      media.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return null;
}
