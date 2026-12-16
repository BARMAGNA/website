"use client";

import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function BackToTop({ onReturn }: { onReturn: () => void }) {
  const { ringRef, visible } = useScrollProgress();

  return (
    <div
      className="studio-back-to-top"
      data-visible={visible || undefined}
      inert={!visible}
    >
      <button
        type="button"
        className="studio-back-to-top__control"
        aria-label="Back to top"
        title="Back to top"
        onClick={onReturn}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 56 56"
          className="studio-back-to-top__ring"
        >
          <circle
            cx="28"
            cy="28"
            r="24"
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.24"
          />
          <circle
            ref={ringRef}
            cx="28"
            cy="28"
            r="24"
            pathLength="1"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        </svg>
        <ArrowUp
          size={20}
          aria-hidden="true"
          className="studio-back-to-top__arrow"
        />
      </button>
    </div>
  );
}
