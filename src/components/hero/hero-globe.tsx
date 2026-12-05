"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode, type Ref } from "react";

const GlobeScene = dynamic(() => import("./hero-globe-scene"), {
  ssr: false,
});

class GlobeFallbackBoundary extends Component<{ children: ReactNode }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function HeroGlobe({
  effectsEnabled,
  horizonRef,
}: {
  effectsEnabled: boolean;
  horizonRef: Ref<HTMLDivElement>;
}) {
  return (
    <div className="hero-globe" aria-hidden="true" data-hero-globe>
      <div className="hero-globe__halo" />
      <div className="hero-globe__horizon" ref={horizonRef} />
      <div className="hero-globe__orbit hero-globe__orbit--outer" />
      <div className="hero-globe__orbit hero-globe__orbit--inner" />
      <div className="hero-globe__window">
        <div className="hero-globe__fallback" />
        {effectsEnabled && (
          <GlobeFallbackBoundary>
            <GlobeScene />
          </GlobeFallbackBoundary>
        )}
      </div>
    </div>
  );
}
