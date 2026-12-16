"use client";

import { useId, useState, type ReactNode } from "react";
import FadeContent from "@/components/ui/fade-content";
import { GlowCard } from "@/components/ui/spotlight-card";
import { useInViewport } from "@/hooks/use-in-viewport";

/** Barmagna's four-tile adaptation of Shadcnblocks Bento 2. */
export function Bento2({ children }: { children: ReactNode }) {
  return <div className="about-bento">{children}</div>;
}

export function Bento2Tile({
  variant,
  title,
  description,
  children,
}: {
  variant: "terminal" | "workflow" | "products" | "ai";
  title: string;
  description: string;
  children: (motion: { active: boolean; revealed: boolean }) => ReactNode;
}) {
  const { ref, inView } = useInViewport<HTMLElement>();
  const titleId = useId();
  const descriptionId = `${titleId}-description`;
  const [revealed, setRevealed] = useState(false);
  const active = revealed && inView;
  const captionAbove = variant === "products" || variant === "terminal";
  const delay = variant === "terminal" || variant === "ai" ? 0.1 : 0;
  const caption = (
    <FadeContent className="about-bento__caption" stagger={0.075} delay={delay}>
      <h3 id={titleId}>{title}</h3>
      <p id={descriptionId}>{description}</p>
    </FadeContent>
  );

  return (
    <div
      className="about-bento__item"
      data-tile={variant}
      data-caption={captionAbove ? "above" : "below"}
    >
      {captionAbove && caption}
      <FadeContent
        as={GlowCard}
        ref={ref}
        className="about-bento__tile"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-revealed={revealed}
        data-active={active}
        delay={delay}
        blur={false}
        onStart={() => setRevealed(true)}
        onReducedMotion={() => setRevealed(false)}
      >
        {children({ active, revealed })}
      </FadeContent>
      {!captionAbove && caption}
    </div>
  );
}
