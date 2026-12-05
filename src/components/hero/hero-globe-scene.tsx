"use client";

import { useEffect, useRef, useState } from "react";
import { World } from "@/components/ui/globe";
import { globeDestinations, globeOrigin } from "@/constants/hero-data";

const routes = globeDestinations.map(({ lat, lng, altitude, color }) => ({
  from: globeOrigin,
  to: { lat, lng },
  altitude,
  color,
}));

export default function HeroGlobeScene() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [countries, setCountries] = useState<object[]>();
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const abort = new AbortController();
    fetch("/globe/countries.geojson", { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Globe geography unavailable");
        return response.json() as Promise<{ features: object[] }>;
      })
      .then(({ features }) => setCountries(features))
      .catch(() => {});

    let inView = true;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updateVisibility();
    });
    observer.observe(frame.parentElement ?? frame);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      abort.abort();
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <div
      ref={frameRef}
      className="hero-globe__render"
      data-ready={ready || undefined}
    >
      {countries && (
        <World
          countries={countries}
          routes={routes}
          center={globeOrigin}
          visible={visible}
          onReady={() => setReady(true)}
          onLost={() => setReady(false)}
        />
      )}
    </div>
  );
}
