"use client";

import { useEffect, useRef, useState } from "react";

export function useInViewport<Element extends HTMLElement>(once = false) {
  const ref = useRef<Element>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (once && entry.isIntersecting) observer.disconnect();
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, [once]);

  return { ref, inView };
}
