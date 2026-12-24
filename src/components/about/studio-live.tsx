"use client";

import { AiToolsStrip } from "@/components/ui/ai-tools-strip";
import { Terminal } from "@/components/ui/terminal";
import { aboutTerminal } from "@/constants/about-data";
import { useInViewport } from "@/hooks/use-in-viewport";

/** The terminal, typing only while someone can see it. */
export function StudioTerminal() {
  const { ref, inView } = useInViewport<HTMLDivElement>();
  return (
    <div ref={ref}>
      <Terminal active={inView} {...aboutTerminal} />
    </div>
  );
}

export function StudioTools() {
  const { ref, inView } = useInViewport<HTMLDivElement>();
  return (
    <div ref={ref} className="halves__tools">
      <AiToolsStrip active={inView} />
    </div>
  );
}
