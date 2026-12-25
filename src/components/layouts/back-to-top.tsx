"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { layoutLabels } from "@/constants/layout-data";

/** Fills with liquid while the page is read, and launches back to its start. */
export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const button = ref.current;
      if (!button) return;
      const shown = window.scrollY > window.innerHeight * 0.8;
      button.toggleAttribute("data-shown", shown);
      if (!shown) delete button.dataset.launched;
    }
    function queue() {
      frame ||= requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  function launch() {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ref.current) ref.current.dataset.launched = "";
    window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
  }

  return (
    <button
      ref={ref}
      type="button"
      className="to-top"
      onClick={launch}
      aria-label={layoutLabels.backToTop}
    >
      <span className="to-top__water" aria-hidden="true">
        <svg viewBox="0 0 200 110" preserveAspectRatio="none">
          <path d="M0 6q25-9 50 0t50 0 50 0 50 0V110H0Z" />
        </svg>
      </span>
      <ArrowUp aria-hidden="true" />
    </button>
  );
}
