"use client";

import {
  Braces,
  Database,
  PanelsTopLeft,
  PenTool,
  Smartphone,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { useInViewport } from "@/hooks/use-in-viewport";

const disciplines = [
  { label: "Design", icon: PenTool },
  { label: "Frontend", icon: PanelsTopLeft },
  { label: "Backend", icon: Database },
] as const;

const outcomes = [
  { label: "Apps", icon: Smartphone },
  { label: "APIs", icon: Braces },
  { label: "Automation", icon: Workflow },
] as const;

const connections = [
  { path: "M90 36 H150 C220 36 198 108 265 108 H300", delay: 0 },
  { path: "M90 108 H300", delay: 0.48 },
  { path: "M90 180 H150 C220 180 198 108 265 108 H300", delay: 0.94 },
  { path: "M300 108 H335 C402 108 380 36 450 36 H510", delay: 1.4 },
  { path: "M300 108 H510", delay: 1.88 },
  { path: "M300 108 H335 C402 108 380 180 450 180 H510", delay: 2.34 },
] as const;

function WorkflowNodes({
  nodes,
  label,
}: {
  nodes: typeof disciplines | typeof outcomes;
  label: string;
}) {
  return (
    <ul className="studio-workflow__nodes" aria-label={label}>
      {nodes.map(({ label, icon: Icon }) => (
        <li key={label} className="studio-workflow__node">
          <Icon aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

export function StudioWorkflow() {
  const { ref, inView } = useInViewport<HTMLDivElement>();

  return (
    <figure className="studio-workflow">
      <figcaption>How we work together</figcaption>
      <div className="studio-workflow__map" ref={ref} data-in-view={inView}>
        <svg
          className="studio-workflow__wires"
          viewBox="0 0 600 216"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {connections.map(({ path, delay }) => (
            <g key={path}>
              <path d={path} />
              <path
                d={path}
                pathLength={100}
                className="studio-workflow__pulse"
                style={{ "--beam-delay": `${delay}s` } as CSSProperties}
              />
            </g>
          ))}
        </svg>
        <WorkflowNodes label="Team disciplines" nodes={disciplines} />
        <div className="studio-workflow__hub">
          <Image
            src="/Website_Favicon/favicon-48x48.png"
            width={34}
            height={34}
            alt=""
          />
          <span>Barmagna</span>
        </div>
        <WorkflowNodes label="What we build" nodes={outcomes} />
      </div>
    </figure>
  );
}
