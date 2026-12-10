"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function SectionBackdrop({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const backdrop = ref.current;
      if (!backdrop) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(backdrop.querySelectorAll("span"), {
          yPercent: 46,
          opacity: 0,
          stagger: 0.09,
          ease: "none",
          scrollTrigger: {
            trigger: backdrop,
            start: "top 98%",
            end: "top 60%",
            scrub: 0.45,
          },
        });
      });
      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="section-backdrop" aria-hidden="true">
      {Array.from(text, (character, index) => (
        <span key={index}>{character}</span>
      ))}
    </div>
  );
}
