"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { createContext, useContext, type ReactNode } from "react";
import { usePageLoader, type EntrancePhase } from "@/hooks/use-page-loader";

const EntrancePhaseContext = createContext<EntrancePhase>("ready");
const FinishSceneContext = createContext<() => void>(() => {});

export function usePageEntrance() {
  return useContext(EntrancePhaseContext);
}

export function useFinishScene() {
  return useContext(FinishSceneContext);
}

export function PageEntrance({ children }: { children: ReactNode }) {
  const { phase, finishScene, videoRef, skipRef } = usePageLoader();

  return (
    <EntrancePhaseContext value={phase}>
      <FinishSceneContext value={finishScene}>
        <div className="studio-home page-entrance" data-page-stage={phase}>
          {phase === "intro" && (
            <div
              className="page-intro"
              aria-label="Barmagna introduction"
              role="region"
            >
              <Image
                className="page-intro__logo"
                src="/barmagna-logo-light.png"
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
          <div className="page-entrance__content">{children}</div>
          <noscript>
            <span className="page-entrance__no-script" hidden />
          </noscript>
        </div>
      </FinishSceneContext>
    </EntrancePhaseContext>
  );
}
