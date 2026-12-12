import { Fragment } from "react";
import FadeContent from "@/components/ui/fade-content";

export function SectionHeading({
  id,
  lines,
  as: Heading = "h2",
}: {
  id: string;
  lines: readonly string[];
  as?: "h1" | "h2";
}) {
  return (
    <Heading id={id} className="section-heading" aria-label={lines.join(" ")}>
      {lines.map((line, index) => (
        <FadeContent
          as="span"
          key={line}
          className="section-heading__line"
          aria-hidden="true"
          stagger={0.045}
          blur={3}
          delay={index * 0.08}
          initialOpacity={0.18}
        >
          {line.split(" ").map((word, wordIndex) => (
            <Fragment key={wordIndex}>
              {wordIndex > 0 && " "}
              <span>{word}</span>
            </Fragment>
          ))}
        </FadeContent>
      ))}
    </Heading>
  );
}
