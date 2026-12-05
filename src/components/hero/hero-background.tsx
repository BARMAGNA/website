import type { RefObject } from "react";
import GhostFibers from "@/components/ui/ghost-fibers";
import { LaserFlow } from "@/components/ui/laser-flow";

export function HeroBackground({
  effectsEnabled,
  horizonRef,
}: {
  effectsEnabled: boolean;
  horizonRef: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="hero-background" aria-hidden="true" data-hero-terrain>
      <div className="hero-background__fallback" />
      {effectsEnabled && (
        <>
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
            className="hero-background__laser"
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
        </>
      )}
    </div>
  );
}
