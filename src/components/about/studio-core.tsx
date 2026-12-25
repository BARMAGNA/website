"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useInViewport } from "@/hooks/use-in-viewport";

const Strands = dynamic(() => import("@/components/about/strands"), {
  ssr: false,
});
const WebThreads = dynamic(() => import("@/components/about/web-threads"), {
  ssr: false,
});

const query = "(prefers-reduced-motion: reduce)";
function subscribe(update: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

/**
 * Threads of work running through one glass core. Both drawings start when they
 * come into view and pause themselves off screen; removing them would stall the
 * page while the browser frees the graphics memory.
 */
export function StudioCore() {
  const { ref, inView } = useInViewport<HTMLDivElement>(true);
  const isStill = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );

  return (
    <div ref={ref} className="core__visual" aria-hidden="true">
      {inView && !isStill && (
        <>
          <div className="core__threads">
            <WebThreads
              colors={["#5c7567", "#8faf9a", "#d6a65d"]}
              coreColor="#f5f2e9"
              threadCount={6}
              spread={0.29}
              frequency={3.8}
              angle={-8}
              brightness={0.82}
              depth={0.35}
              pulses={0.35}
              fade={0.22}
              grain={0}
              intro={false}
              dpr={0.75}
              maxFps={30}
            />
          </div>
          <div className="core__orb">
            <Strands
              colors={["#6b8f77", "#d6a65d", "#edf5e6", "#85ba97", "#426455"]}
              speed={0.72}
              listening
              energy={0.72}
              dispersion={0.48}
              glassSize={1.18}
              maxDevicePixelRatio={1.5}
            />
          </div>
        </>
      )}
    </div>
  );
}
