"use client";

import {
  createContext,
  useContext,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { GlowCard } from "@/components/ui/spotlight-card";
import { useInViewport } from "@/hooks/use-in-viewport";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const RevealedTiles = createContext<readonly string[]>([]);

/** Barmagna's four-tile adaptation of Shadcnblocks Bento 2. */
export function Bento2({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState<string[]>([]);

  useGSAP(
    () => {
      const grid = ref.current;
      if (!grid) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tiles = [...grid.querySelectorAll<HTMLElement>("[data-tile]")];
        const queue = gsap.timeline({ paused: true });
        const pending: HTMLElement[] = [];
        let revealing = false;
        let timer = 0;

        gsap.set(grid.querySelectorAll(".about-bento__tile"), {
          opacity: 0,
          y: 48,
          scale: 0.975,
        });
        gsap.set(grid.querySelectorAll(".about-bento__caption h3"), {
          opacity: 0,
          y: 18,
        });
        gsap.set(grid.querySelectorAll(".about-bento__caption p"), {
          opacity: 0,
          filter: "blur(5px)",
        });
        gsap.set(grid.querySelectorAll("[data-bento-detail]"), {
          opacity: 0,
          y: 8,
        });

        const revealNext = () => {
          const tile = pending.shift();
          if (!tile) {
            revealing = false;
            return;
          }

          revealing = true;
          const start = queue.time();
          const name = tile.dataset.tile ?? "";
          const detail = tile.querySelectorAll("[data-bento-detail]");
          const captionAbove = tile.dataset.caption === "above";
          const textStart = captionAbove ? 0 : 0.4;

          queue.to(
            tile.querySelector(".about-bento__tile"),
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "opacity,transform",
            },
            start + (captionAbove ? 0.14 : 0),
          );
          queue.call(
            () => {
              setRevealed((current) => [...current, name]);
              // Start the next gap after this callback even when a frame is slow.
              timer = window.setTimeout(revealNext, 220);
            },
            [],
            start + 0.22,
          );
          if (detail.length) {
            queue.to(
              detail,
              {
                opacity: 1,
                y: 0,
                stagger: 0.095,
                duration: 0.36,
                clearProps: "opacity,transform",
              },
              start + 0.3,
            );
          }
          queue.to(
            tile.querySelector(".about-bento__caption h3"),
            {
              opacity: 1,
              y: 0,
              duration: 0.52,
              ease: "power3.out",
              clearProps: "opacity,transform",
            },
            start + textStart,
          );
          queue.to(
            tile.querySelector(".about-bento__caption p"),
            {
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.54,
              clearProps: "opacity,filter",
            },
            start + textStart + 0.2,
          );
          queue.play();
        };

        const triggers = ScrollTrigger.batch(tiles, {
          start: "top 94%",
          once: true,
          onEnter: (entries) => {
            pending.push(...tiles.filter((item) => entries.includes(item)));
            if (!revealing) revealNext();
          },
        });

        return () => {
          triggers.forEach((trigger) => trigger.kill());
          window.clearTimeout(timer);
          queue.kill();
          setRevealed([]);
        };
      });

      return () => media.revert();
    },
    { scope: ref },
  );

  return (
    <RevealedTiles.Provider value={revealed}>
      <div ref={ref} className="about-bento">
        {children}
      </div>
    </RevealedTiles.Provider>
  );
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
  const revealed = useContext(RevealedTiles).includes(variant);
  const active = revealed && inView;
  const captionAbove = variant === "products" || variant === "terminal";
  const caption = (
    <div className="about-bento__caption">
      <h3 id={titleId}>{title}</h3>
      <p id={descriptionId}>{description}</p>
    </div>
  );

  return (
    <div
      className="about-bento__item"
      data-tile={variant}
      data-caption={captionAbove ? "above" : "below"}
    >
      {captionAbove && caption}
      <GlowCard
        ref={ref}
        className="about-bento__tile"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-revealed={revealed}
        data-active={active}
      >
        {children({ active, revealed })}
      </GlowCard>
      {!captionAbove && caption}
    </div>
  );
}
