"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollProgress() {
  const ringRef = useRef<SVGCircleElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ring = ringRef.current;
    const scroller = document.scrollingElement;
    if (!ring || !scroller) return;

    let frame = 0;
    let wasVisible = false;

    const update = () => {
      frame = 0;
      const distance = Math.max(
        0,
        scroller.scrollHeight - scroller.clientHeight,
      );
      const offset = Math.max(0, scroller.scrollTop);
      const progress = distance > 0 ? Math.min(1, offset / distance) : 0;
      ring.setAttribute("stroke-dashoffset", String(1 - progress));

      const threshold = Math.min(
        420,
        scroller.clientHeight * 0.55,
        distance * 0.6,
      );
      const nextVisible =
        distance >= 100 && offset > threshold * (wasVisible ? 0.6 : 1);
      if (nextVisible !== wasVisible) {
        wasVisible = nextVisible;
        setVisible(nextVisible);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, []);

  return { ringRef, visible };
}
