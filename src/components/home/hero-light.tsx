"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const GhostFibers = dynamic(() => import("@/components/home/ghost-fibers"), {
  ssr: false,
});
const LaserFlow = dynamic(
  () =>
    import("@/components/home/laser-flow").then((module) => module.LaserFlow),
  { ssr: false },
);

/** Fibres and a beam behind the horizon, on large screens, while in view. */
export function HeroLight() {
  const ref = useRef<HTMLDivElement>(null);
  const horizonRef = useRef<HTMLDivElement>(null);
  const [isOn, setIsOn] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
    );
    const hero = ref.current?.closest<HTMLElement>("[data-planet-hero]");
    // Leaves once the title has gone, and comes back with it.
    const update = () => {
      const next =
        media.matches &&
        window.scrollY < (hero?.offsetTop ?? 0) + window.innerHeight;
      setIsOn(next);
      if (next) setHasStarted(true);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    media.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <div ref={ref} className="hero__light" aria-hidden="true">
      <div ref={horizonRef} className="hero__horizon" />
      {hasStarted && (
        // Hidden rather than removed: both pause themselves when not displayed.
        <div className="hero__effects" hidden={!isOn}>
          <GhostFibers
            glowColor="#a0c7ae"
            lineColor="#b9b18c"
            secondaryColor="#6f9482"
            gradient="along"
            scale={0.64}
            spread={2.3}
            volume={0.68}
            waves={0.92}
            twist={1.22}
            rotation={16}
            perspective={0.46}
            threads={84}
            density={1.14}
            thickness={0.87}
            depthOfField={0.46}
            maxBlurRadius={1.65}
            speed={0.42}
            flow={0.4}
            rollSpeed={0.17}
            particles={0.1}
            sparkle={0.34}
            glow={0.23}
            brightness={1.85}
            grain={0}
            vignette={0}
            hoverEffect="glow"
            mouseStrength={0.78}
            pulseInterval={6.8}
            dpr={1}
          />
          <LaserFlow
            className="hero__laser"
            surfaceRef={horizonRef}
            beamPosition={0.5}
            color="#a1cfb4"
            intensity={1.15}
            beamWidth={0.76}
            flare={1.05}
            spread={1.18}
            spill={0}
            fog={0.23}
            dust={0.2}
            streaks={0.65}
            dots={0.34}
            pulse={1.15}
            speed={0.89}
            dpr={0.78}
          />
        </div>
      )}
    </div>
  );
}
