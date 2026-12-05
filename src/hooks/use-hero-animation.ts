"use client";

import { useRef } from "react";
import {
  useFinishScene,
  usePageEntrance,
} from "@/components/layouts/page-entrance";
import { gsap, useGSAP } from "@/lib/gsap";

export function useHeroAnimation() {
  const sectionRef = useRef<HTMLElement>(null);
  const phase = usePageEntrance();
  const finishScene = useFinishScene();

  useGSAP(
    () => {
      if (phase !== "scene") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishScene();
        return;
      }

      const select = gsap.utils.selector(sectionRef);
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out", clearProps: "opacity,transform" },
        onComplete: finishScene,
      });

      timeline
        .from(select("[data-hero-terrain]"), { opacity: 0, duration: 1 })
        .from(
          select("[data-hero-reveal]"),
          { opacity: 0, y: 16, duration: 0.64, stagger: 0.14 },
          0.12,
        )
        .from(
          select("[data-hero-globe]"),
          { opacity: 0, y: 22, duration: 0.8 },
          0.31,
        )
        .from(
          select("[data-hero-technology]"),
          { opacity: 0, y: 8, duration: 0.38, stagger: 0.045 },
          0.76,
        );
    },
    { scope: sectionRef, dependencies: [phase], revertOnUpdate: true },
  );

  return {
    sectionRef,
    effectsEnabled: phase === "scene" || phase === "ready",
  };
}
