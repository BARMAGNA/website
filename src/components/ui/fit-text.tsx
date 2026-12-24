import type { CSSProperties } from "react";
import { fitLines } from "@/lib/fit-type";
import { cn } from "@/lib/utils";

/**
 * Large text whose lines stretch to fill the column. `lines` holds the wide
 * layout; each line is split into the chunks that stand alone on a phone.
 */
export function FitText({
  as: Tag = "p",
  lines,
  minimumLength,
  minimumLengthNarrow,
  className,
  id,
}: {
  as?: "h1" | "h2" | "p" | "span";
  lines: readonly (readonly string[])[];
  minimumLength?: number;
  minimumLengthNarrow?: number;
  className?: string;
  id?: string;
}) {
  const wide = fitLines(
    lines.map((chunks) => chunks.join(" ")),
    minimumLength,
  );
  const narrow = fitLines(lines.flat(), minimumLengthNarrow);
  let chunkIndex = 0;

  return (
    <Tag
      id={id}
      className={cn("fit", className)}
      style={
        {
          "--fit-size": `${wide.size}cqi`,
          "--fit-size-narrow": `${narrow.size}cqi`,
        } as CSSProperties
      }
    >
      {lines.map((chunks, lineIndex) => (
        <span key={chunks.join(" ")} className="fit__line">
          {chunks.map((chunk) => (
            <span
              key={chunk}
              className="fit__chunk"
              style={
                {
                  "--fit-width": `${wide.widths[lineIndex]}%`,
                  "--fit-width-narrow": `${narrow.widths[chunkIndex++]}%`,
                } as CSSProperties
              }
            >
              {chunk}{" "}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
