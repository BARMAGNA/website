"use client";

import { useReducedMotion } from "motion/react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";

const ElectricBorder = dynamic(
  () => import("@/components/ui/electric-border"),
  { ssr: false },
);

// Long enough that cards passing under a still cursor while the page scrolls
// do not each start a WebGL border.
const hoverIntentMs = 120;

export function ProjectCardSurface({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) {
  const [radius, setRadius] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const hoverTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  function stopHover() {
    window.clearTimeout(hoverTimer.current);
    setRadius(null);
  }

  return (
    <Card
      id={id}
      role="article"
      aria-labelledby={`${id}-title`}
      className="project-card"
      onPointerEnter={(event) => {
        if (
          event.pointerType === "touch" ||
          !window.matchMedia("(any-hover: hover) and (any-pointer: fine)")
            .matches
        ) {
          return;
        }

        const card = event.currentTarget;
        window.clearTimeout(hoverTimer.current);
        hoverTimer.current = window.setTimeout(() => {
          const corner = getComputedStyle(card).borderTopLeftRadius;
          setRadius(Number.parseFloat(corner));
        }, hoverIntentMs);
      }}
      onPointerLeave={stopHover}
      onPointerCancel={stopHover}
    >
      {children}
      {radius !== null && !reducedMotion && (
        <ElectricBorder
          className="project-card__electric"
          borderRadius={Math.max(0, radius - 2)}
          color="#8faf9a"
          glowColor="#97d2ae"
          speed={0.8}
          chaos={0.38}
          spread={0.34}
          strands={2}
          thickness={1.35}
          glow={0.5}
          intensity={0.75}
          arcs={0.45}
          flicker={0.25}
        >
          {null}
        </ElectricBorder>
      )}
    </Card>
  );
}
