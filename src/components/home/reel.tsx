"use client";

import type { CSSProperties, FocusEvent, ReactNode } from "react";

// The share of the section that passes before the sheet starts to move, so the
// heading can be read first.
const hold = 0.07;

/**
 * A section whose content is drawn sideways while the page scrolls down. CSS
 * does the moving. This only brings a panel into view when the keyboard reaches
 * something inside it, because the browser cannot scroll to a moved element.
 */
export function Reel({
  className,
  labelledBy,
  count,
  children,
}: {
  className: string;
  labelledBy: string;
  count: number;
  children: ReactNode;
}) {
  function showFocused(event: FocusEvent<HTMLElement>) {
    const section = event.currentTarget;
    const stage = section.firstElementChild;
    const track = stage?.firstElementChild;
    if (!stage || !track || getComputedStyle(stage).position !== "sticky") {
      return;
    }
    // Worked out from the scroll offset, since the moved positions are only
    // refreshed on the next frame and keys can arrive faster than that.
    const travel = track.scrollWidth - stage.clientWidth;
    const length = section.offsetHeight - stage.clientHeight;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const progress = (window.scrollY - top) / length;
    const moved =
      Math.min(1, Math.max(0, (progress - hold) / (1 - hold))) * travel;
    const start = track.getBoundingClientRect().left;
    const target = event.target.getBoundingClientRect();
    const isVisible =
      progress >= 0 &&
      progress <= 1 &&
      target.left - start >= moved &&
      target.right - start <= moved + stage.clientWidth;
    if (isVisible) return;

    const panel = event.target.closest("[data-panel]") ?? event.target;
    const { left, width } = panel.getBoundingClientRect();
    const centred = left - start + width / 2 - stage.clientWidth / 2;
    const share = Math.min(1, Math.max(0, centred / travel));
    window.scrollTo({
      top: top + (hold + (1 - hold) * share) * length,
      behavior: "instant",
    });
  }

  return (
    <section
      className={`cover ${className}`}
      aria-labelledby={labelledBy}
      style={{ "--count": count, "--hold": `${hold * 100}%` } as CSSProperties}
      onFocus={showFocused}
    >
      {children}
    </section>
  );
}
