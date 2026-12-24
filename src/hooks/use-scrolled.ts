"use client";

import { useEffect, useRef } from "react";

/** Marks an element once the page has left the top, so it can settle smaller. */
export function useScrolled<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    function update() {
      const element = ref.current;
      if (!element) return;
      // Two thresholds, so it does not flicker around a single point.
      const isScrolled = element.hasAttribute("data-scrolled");
      element.toggleAttribute(
        "data-scrolled",
        window.scrollY > (isScrolled ? 18 : 64),
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return ref;
}
