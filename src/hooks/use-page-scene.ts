"use client";

import { useRef } from "react";
import type { EntrancePhase } from "@/hooks/use-page-loader";
import { gsap, useGSAP } from "@/lib/gsap";

export function usePageScene(phase: EntrancePhase, finishScene: () => void) {
  const sceneRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (phase !== "scene") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishScene();
        return;
      }

      const select = gsap.utils.selector(sceneRef);
      const navItems = select("[data-nav-reveal]").filter(
        (item) => item.getClientRects().length > 0,
      );
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "opacity,transform" },
        onComplete: finishScene,
      });

      timeline
        .from(select("[data-hero-terrain]"), { opacity: 0, duration: 1.05 }, 0)
        .from(
          select("[data-nav-shell]"),
          { y: -24, scale: 0.94, opacity: 0, duration: 0.68 },
          0.06,
        )
        .from(
          navItems,
          { y: 7, opacity: 0, duration: 0.43, stagger: 0.045 },
          0.29,
        )
        .from(
          select("[data-hero-globe]"),
          { opacity: 0, y: 26, duration: 0.92 },
          0.17,
        )
        .from(
          select("[data-hero-reveal]"),
          { opacity: 0, y: 18, duration: 0.65, stagger: 0.14 },
          0.25,
        )
        .from(
          select("[data-hero-action]"),
          { opacity: 0, y: 12, duration: 0.56, stagger: 0.09 },
          0.69,
        )
        .from(
          select("[data-hero-technology]"),
          { opacity: 0, duration: 0.45 },
          0.77,
        )
        .from(
          select("[data-hero-technology-item]"),
          { opacity: 0, y: 9, duration: 0.4, stagger: 0.06 },
          0.8,
        );
    },
    {
      scope: sceneRef,
      dependencies: [phase, finishScene],
      revertOnUpdate: true,
    },
  );

  return sceneRef;
}
