"use client";

import { Fragment, type CSSProperties } from "react";
import { useInViewport } from "@/hooks/use-in-viewport";

export function SectionHeading({
  id,
  lines,
  as: Heading = "h2",
}: {
  id: string;
  lines: readonly string[];
  as?: "h1" | "h2";
}) {
  const { ref, inView } = useInViewport<HTMLHeadingElement>(true);

  return (
    <Heading
      ref={ref}
      id={id}
      className="section-heading"
      aria-label={lines.join(" ")}
      data-in-view={inView}
    >
      {lines.map((line, lineIndex) => (
        <span
          key={line}
          className="section-heading__line"
          aria-hidden="true"
          style={{ "--heading-line": lineIndex } as CSSProperties}
        >
          {line.split(" ").map((word, wordIndex) => (
            <Fragment key={wordIndex}>
              {wordIndex > 0 && " "}
              <span style={{ "--heading-word": wordIndex } as CSSProperties}>
                {word}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </Heading>
  );
}
