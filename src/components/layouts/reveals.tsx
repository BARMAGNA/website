"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { InlineScript } from "@/components/layouts/inline-script";

// Hides what is about to arrive before the first paint. If the page's scripts
// never start, everything is shown again.
const arm = `(function(d){if(matchMedia("(prefers-reduced-motion: reduce)").matches||!window.IntersectionObserver)return;d.dataset.motion="first";setTimeout(function(){if(!window.revealsStarted)delete d.dataset.motion},6000)})(document.documentElement)`;

declare global {
  interface Window {
    /** The first page that was opened. */
    revealsStarted?: string;
  }
}

/** Starts each `data-reveal` element once, when it comes into view. */
export function Reveals() {
  const pathname = usePathname();

  // Before paint: effects wait until the page change has played.
  useLayoutEffect(() => {
    const root = document.documentElement;
    window.revealsStarted ??= pathname;
    // Later pages do not wait for the navigation to open.
    if (root.dataset.motion && window.revealsStarted !== pathname) {
      root.dataset.motion = "next";
    }
  }, [pathname]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // Anything already passed is shown too, for jumps down the page.
          if (!isIntersecting && boundingClientRect.top > 0) continue;
          target.setAttribute("data-seen", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const element of document.querySelectorAll(
      '[data-reveal=""]:not([data-seen])',
    )) {
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return <InlineScript code={arm} />;
}
