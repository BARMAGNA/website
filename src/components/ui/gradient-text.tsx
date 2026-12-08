import type { CSSProperties, ReactNode } from "react";

type GradientTextProps = {
  children: ReactNode;
  colors: readonly [string, string, ...string[]];
  animated?: boolean;
};

export function GradientText({
  children,
  colors,
  animated = true,
}: GradientTextProps) {
  // Repeat the stops so the second half of the gradient starts the next cycle.
  const stops = [...colors, ...colors, colors[0]].join(", ");

  return (
    <span
      className="gradient-text"
      data-animated={animated}
      style={{ "--gradient-text-stops": stops } as CSSProperties}
    >
      {children}
    </span>
  );
}
