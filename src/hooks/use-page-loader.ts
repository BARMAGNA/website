"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type EntrancePhase = "intro" | "scene" | "ready" | "static";

const videoSource = "/intro/barmagna.mp4";
// The intro holds a still logo for its last two seconds, which hides the cost
// of preparing the heavy visuals behind it.
const introHoldSeconds = 1.8;
const introSeenKey = "barmagna:intro-seen";

function wasIntroSeen() {
  try {
    return window.sessionStorage.getItem(introSeenKey) === "true";
  } catch {
    return false;
  }
}

function rememberIntro() {
  try {
    window.sessionStorage.setItem(introSeenKey, "true");
  } catch {
    // Storage can be blocked; the intro then simply plays on every visit.
  }
}

export function usePageLoader() {
  const [phase, setPhase] = useState<EntrancePhase>("intro");
  const [visualsWarm, setVisualsWarm] = useState(false);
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
      rememberIntro();

      const deepLink = window.location.hash && window.location.hash !== "#home";
      if (!deepLink) window.scrollTo({ top: 0, behavior: "instant" });
      setPhase(reducedMotion.matches || deepLink ? "static" : "scene");
    }

    const onPlaying = () => {
      player.dataset.playing = "true";
    };
    const onTimeUpdate = () => {
      if (player.duration - player.currentTime <= introHoldSeconds) {
        setVisualsWarm(true);
      }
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
    player.addEventListener("timeupdate", onTimeUpdate);
    player.addEventListener("ended", onSkip);
    player.addEventListener("error", onSkip);
    skip.addEventListener("click", onSkip);
    window.addEventListener("keydown", onKey);
    reducedMotion.addEventListener("change", onMotionChange);

    if (
      reducedMotion.matches ||
      wasIntroSeen() ||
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
      player.removeEventListener("timeupdate", onTimeUpdate);
      player.removeEventListener("ended", onSkip);
      player.removeEventListener("error", onSkip);
      skip.removeEventListener("click", onSkip);
      window.removeEventListener("keydown", onKey);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  // Without the full intro, prepare them once the hero has settled.
  useEffect(() => {
    if (phase !== "ready") return;
    const timer = window.setTimeout(() => setVisualsWarm(true), 400);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const finishScene = useCallback(() => {
    setPhase((current) => (current === "scene" ? "ready" : current));
  }, []);

  return { phase, visualsWarm, finishScene, videoRef, skipRef };
}
