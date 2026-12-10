"use client";

import { Fragment, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function SectionHeading({
  id,
  lines,
  as: Heading = "h2",
}: {
  id: string;
  lines: readonly string[];
  as?: "h1" | "h2";
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(
    () => {
      const heading = ref.current;
      if (!heading) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(heading.querySelectorAll("[data-heading-word]"), {
          opacity: 0.16,
          filter: "blur(7px)",
          yPercent: 22,
          stagger: 0.055,
          ease: "none",
          scrollTrigger: {
            trigger: heading,
            start: "top 92%",
            end: "top 62%",
            scrub: 0.35,
          },
        });
      });
      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <Heading
      ref={ref}
      id={id}
      className="section-heading"
      aria-label={lines.join(" ")}
    >
      {lines.map((line) => (
        <span key={line} className="section-heading__line" aria-hidden="true">
          {line.split(" ").map((word, wordIndex) => (
            <Fragment key={wordIndex}>
              {wordIndex > 0 && " "}
              <span data-heading-word>{word}</span>
            </Fragment>
          ))}
        </span>
      ))}
    </Heading>
  );
}
