"use client";

import { useEffect, useRef, useState } from "react";

export function useHeroRotation(
  count: number,
  delay: number,
  enabled: boolean,
) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element || count < 2) return;

    let inView = false;
    let timer = 0;
    function schedule() {
      window.clearTimeout(timer);
      if (!inView || document.hidden) return;
      timer = window.setTimeout(() => {
        setIndex((current) => (current + 1) % count);
        schedule();
      }, delay);
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [count, delay, enabled]);

  return { ref, index: enabled ? index : 0 };
}
