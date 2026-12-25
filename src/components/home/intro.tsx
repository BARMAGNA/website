"use client";

import { useEffect, useRef } from "react";
import { InlineScript } from "@/components/layouts/inline-script";
import { introData } from "@/constants/layout-data";

// Runs before the first paint on every entry to the home page, but not when
// moving between pages. Without JavaScript the page simply opens.
const decide = `(function(d){try{var c=navigator.connection||{};if(matchMedia("(prefers-reduced-motion: reduce)").matches||location.hash||c.saveData||/2g/.test(c.effectiveType||""))return;d.dataset.intro="play"}catch(e){}})(document.documentElement)`;

/** The brand film. The hero makes its entrance when `data-intro` turns "done". */
export function Intro() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const video = videoRef.current;
    const skip = skipRef.current;
    if (root.dataset.intro !== "play" || !video || !skip) return;

    function finish() {
      if (root.dataset.intro !== "play") return;
      root.dataset.intro = "done";
      video?.pause();
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") finish();
    }

    // A film that cannot start soon, or stalls, must not keep anyone waiting.
    let limit = window.setTimeout(finish, introData.startLimit);
    function onPlaying() {
      window.clearTimeout(limit);
      limit = window.setTimeout(finish, introData.limit);
    }

    const isUpright = window.matchMedia("(max-aspect-ratio: 4/5)").matches;
    video.src = isUpright ? introData.uprightSrc : introData.src;
    video.playbackRate = introData.speed;
    video.play().catch((error: DOMException) => {
      // Aborted only means this effect is being run again.
      if (error.name !== "AbortError") finish();
    });
    video.addEventListener("playing", onPlaying, { once: true });
    video.addEventListener("ended", finish);
    video.addEventListener("error", finish);
    skip.addEventListener("click", finish);
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(limit);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("ended", finish);
      video.removeEventListener("error", finish);
      skip.removeEventListener("click", finish);
      window.removeEventListener("keydown", onKey);
      // React runs effects twice in development, so only a real exit ends it.
      // Next hides the page it leaves instead of removing it.
      window.setTimeout(() => {
        if (!video.getClientRects().length) delete root.dataset.intro;
      });
    };
  }, []);

  return (
    <>
      <InlineScript code={decide} />
      <div className="intro" role="region" aria-label={introData.label}>
        <video ref={videoRef} muted playsInline preload="none" aria-hidden />
        <button type="button" ref={skipRef}>
          {introData.skip}
        </button>
      </div>
    </>
  );
}
