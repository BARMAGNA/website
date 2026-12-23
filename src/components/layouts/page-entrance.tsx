"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { createContext, useContext, type ReactNode } from "react";
import { brandWordmarkUrl } from "@/constants/layout-data";
import { usePageLoader, type EntrancePhase } from "@/hooks/use-page-loader";
import { usePageScene } from "@/hooks/use-page-scene";

const EntrancePhaseContext = createContext<EntrancePhase>("ready");

const VisualsWarmContext = createContext(false);

/** True once visuals below the fold may mount early, before they scroll in. */
export function useVisualsWarm() {
  return useContext(VisualsWarmContext);
}

export function usePageEntrance() {
  return useContext(EntrancePhaseContext);
}

export function PageEntrance({ children }: { children: ReactNode }) {
  const { phase, visualsWarm, finishScene, videoRef, skipRef } =
    usePageLoader();
  const sceneRef = usePageScene(phase, finishScene);

  return (
    <EntrancePhaseContext value={phase}>
      <div className="studio-home page-entrance" data-page-stage={phase}>
        {phase === "intro" && (
          <div
            className="page-intro"
            data-lenis-prevent
            aria-label="Barmagna introduction"
            role="region"
          >
            <Image
              className="page-intro__logo"
              src={brandWordmarkUrl}
              alt="Barmagna"
              width={324}
              height={108}
              priority
            />
            <video
              className="page-intro__video"
              ref={videoRef}
              muted
              playsInline
              preload="none"
              aria-hidden="true"
            />
            <button className="page-intro__skip" type="button" ref={skipRef}>
              Skip intro <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        )}
        <div className="page-entrance__content" ref={sceneRef}>
          <VisualsWarmContext value={visualsWarm}>
            {children}
          </VisualsWarmContext>
        </div>
        <noscript>
          <span className="page-entrance__no-script" hidden />
        </noscript>
      </div>
    </EntrancePhaseContext>
  );
}
