import type { ComponentType } from "react";
import { projectSketches, type SketchId } from "@/constants/project-sketches";
import { cn } from "@/lib/utils";
import { BasicDietSketch } from "./basic-diet";
import { BistroBlissSketch } from "./bistro-bliss";
import { MinistrySketch } from "./ministry";
import { NoorElrahmaSketch } from "./noor-elrahma";
import { TofKsaSketch } from "./tof-ksa";

const drawings: Readonly<Record<SketchId, ComponentType>> = {
  "basic-diet": BasicDietSketch,
  "noor-elrahma": NoorElrahmaSketch,
  "tof-ksa": TofKsaSketch,
  ministry: MinistrySketch,
  "bistro-bliss": BistroBlissSketch,
};

/** A project acted out in miniature. `still` shows it as a picture only. */
export function Sketch({
  id,
  still = false,
  className,
}: {
  id: SketchId;
  still?: boolean;
  className?: string;
}) {
  const Drawing = drawings[id];
  return (
    <div
      className={cn("sketch", className)}
      data-tone={projectSketches[id].tone}
      inert={still}
    >
      <div className="sketch__stage">
        <Drawing />
      </div>
    </div>
  );
}
