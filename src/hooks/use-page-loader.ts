"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type EntrancePhase = "intro" | "scene" | "ready" | "static";

const videoSource = "/intro/barmagna.mp4";

export function usePageLoader() {
  const [phase, setPhase] = useState<EntrancePhase>("intro");
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const player = videoRef.current;
    const skip = skipRef.current;
    if (!player || !skip) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let finishing = false;
    let videoTimeout = 0;

    function enter() {
      if (disposed || finishing) return;
      finishing = true;
      window.clearTimeout(videoTimeout);
      player?.pause();

      const deepLink = window.location.hash && window.location.hash !== "#home";
      if (!deepLink) window.scrollTo({ top: 0, behavior: "instant" });
      setPhase(reducedMotion.matches || deepLink ? "static" : "scene");
    }

    const onPlaying = () => {
      player.dataset.playing = "true";
    };
    const onSkip = () => enter();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onSkip();
    };
    const onMotionChange = () => {
      if (!reducedMotion.matches) return;
      setPhase("static");
    };

    player.addEventListener("playing", onPlaying);
    player.addEventListener("ended", onSkip);
    player.addEventListener("error", onSkip);
    skip.addEventListener("click", onSkip);
    window.addEventListener("keydown", onKey);
    reducedMotion.addEventListener("change", onMotionChange);

    if (
      reducedMotion.matches ||
      (window.location.hash && window.location.hash !== "#home")
    ) {
      window.queueMicrotask(onSkip);
    } else {
      player.src = videoSource;
      player.defaultMuted = true;
      player.muted = true;
      player.playbackRate = 1.16;
      videoTimeout = window.setTimeout(onSkip, 9400);
      player.play().catch(onSkip);
    }

    return () => {
      disposed = true;
      window.clearTimeout(videoTimeout);
      player.pause();
      player.removeEventListener("playing", onPlaying);
      player.removeEventListener("ended", onSkip);
      player.removeEventListener("error", onSkip);
      skip.removeEventListener("click", onSkip);
      window.removeEventListener("keydown", onKey);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  const finishScene = useCallback(() => {
    setPhase((current) => (current === "scene" ? "ready" : current));
  }, []);

  return { phase, finishScene, videoRef, skipRef };
}
