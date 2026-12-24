"use client";

import { Check, Database, PanelsTopLeft, PenTool } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  aboutWorkflow,
  aboutWorkflowDeliverables,
} from "@/constants/about-data";
import { brandSymbol } from "@/constants/layout-data";
import { useInViewport } from "@/hooks/use-in-viewport";

const disciplineIcons = {
  design: PenTool,
  frontend: PanelsTopLeft,
  backend: Database,
};

const connections = [
  { path: "M102 58 H157 C204 58 203 108 254 108 H300", delay: 0 },
  { path: "M102 108 H300", delay: 0.32 },
  { path: "M102 158 H157 C204 158 203 108 254 108 H300", delay: 0.64 },
  { path: "M300 108 H351 C404 108 410 82 452 82 H498", delay: 1.48 },
  { path: "M300 108 H351 C404 108 410 134 452 134 H498", delay: 1.86 },
] as const;

/** Three disciplines feeding one brief, and what comes out of it. */
export function StudioWorkflow() {
  const { ref, inView: active } = useInViewport<HTMLDivElement>();
  const [step, setStep] = useState(0);
  const deliverable = aboutWorkflowDeliverables[step];

  useEffect(() => {
    if (!active) return;
    const interval = window.setInterval(() => {
      setStep((current) => (current + 1) % aboutWorkflowDeliverables.length);
    }, 5600);
    return () => window.clearInterval(interval);
  }, [active]);

  return (
    <div ref={ref} className="studio-workflow" aria-hidden="true">
      <div className="studio-workflow__map" data-playing={active}>
        <svg
          className="studio-workflow__wires"
          viewBox="0 0 600 216"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {connections.map(({ path }) => (
            <path d={path} key={path} />
          ))}
        </svg>
        {active && (
          <svg
            className="studio-workflow__signals"
            viewBox="0 0 600 216"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {connections.map(({ path, delay }, index) => (
              <g
                className={
                  index < 3
                    ? "studio-workflow__signal"
                    : "studio-workflow__signal studio-workflow__signal--out"
                }
                key={path}
                opacity={0}
              >
                <circle r={9} opacity={0.15} />
                <circle r={5} opacity={0.55} />
                <circle r={2.8} fill="#fff6de" />
                <animateMotion
                  path={path}
                  begin={`${delay}s`}
                  dur="5.6s"
                  repeatCount="indefinite"
                  keyPoints="0;1;1"
                  keyTimes="0;0.31;1"
                  calcMode="linear"
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0;0"
                  keyTimes="0;0.035;0.25;0.31;1"
                  begin={`${delay}s`}
                  dur="5.6s"
                  repeatCount="indefinite"
                />
              </g>
            ))}
          </svg>
        )}
        <ul className="studio-workflow__nodes">
          {aboutWorkflow.disciplines.map(({ label, icon }) => {
            const Icon = disciplineIcons[icon];
            return (
              <li key={label} className="studio-workflow__node">
                <Icon />
                {label}
              </li>
            );
          })}
        </ul>
        <div className="studio-workflow__studio">
          <div className="studio-workflow__hub">
            <Image {...brandSymbol} alt="" />
          </div>
          <span>{aboutWorkflow.hub}</span>
        </div>
        <div className="studio-workflow__stack">
          <div className="studio-workflow__sheet" key={deliverable.title}>
            <span className="studio-workflow__sheet-title">
              {deliverable.title}
            </span>
            <ul>
              {deliverable.items.map((item) => (
                <li key={item}>
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
