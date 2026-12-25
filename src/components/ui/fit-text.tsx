import type { CSSProperties } from "react";
import { fitLines, lineLength } from "@/lib/fit-type";
import { cn } from "@/lib/utils";

/** The light on the second line of the hero title: [place, red, green, blue]. */
const light = [
  [0, 230, 182, 121],
  [0.45, 143, 175, 154],
  [0.8, 245, 242, 233],
  [1, 230, 182, 121],
] as const;

function lightAt(place: number) {
  const end = Math.max(
    1,
    light.findIndex(([stop]) => stop >= place),
  );
  const [from, ...start] = light[end - 1];
  const [to, ...finish] = light[end];
  const share = (place - from) / (to - from);
  return `rgb(${start
    .map((value, index) => Math.round(value + (finish[index] - value) * share))
    .join(" ")})`;
}

/**
 * Large text whose lines stretch to fill the column. `lines` holds the wide
 * layout; each line is split into the chunks that stand alone on a phone.
 * Its letters rise from a cut one after another. `still` leaves them out.
 */
export function FitText({
  as: Tag = "p",
  lines,
  minimumLength,
  minimumLengthNarrow,
  litLine,
  still = false,
  className,
  id,
}: {
  as?: "h1" | "h2" | "p" | "span";
  lines: readonly (readonly string[])[];
  minimumLength?: number;
  minimumLengthNarrow?: number;
  /** The line drawn with a gradient. */
  litLine?: number;
  still?: boolean;
  className?: string;
  id?: string;
}) {
  const wide = fitLines(
    lines.map((chunks) => chunks.join(" ")),
    minimumLength,
  );
  const narrow = fitLines(lines.flat(), minimumLengthNarrow);
  let chunkIndex = 0;
  let letterIndex = 0;

  function drawLetters(chunk: string, lineIndex: number, offset: number) {
    const line = lines[lineIndex].join(" ");
    const width = wide.widths[lineIndex];
    const whole = lineLength(line, width);
    let place = offset;
    return chunk.split(" ").map((word, wordIndex) => (
      <span key={wordIndex}>
        {wordIndex > 0 && " "}
        {[...word].map((letter, index) => {
          const at = place + wordIndex + index;
          const style = { "--i": letterIndex++ } as Record<string, unknown>;
          if (lineIndex === litLine) {
            // Each letter carries its own slice, so it can move on its own.
            const [from, to] = [at, at + 1].map((end) =>
              lightAt(
                Math.min(1, lineLength(line.slice(0, end), width) / whole),
              ),
            );
            style["--light"] = `linear-gradient(90deg, ${from}, ${to})`;
          }
          if (index === word.length - 1) place += word.length;
          return (
            <span
              key={index}
              className="fit__letter"
              style={style as CSSProperties}
            >
              {letter}
            </span>
          );
        })}
      </span>
    ));
  }

  return (
    <Tag
      id={id}
      className={cn("fit", className)}
      data-reveal={still ? undefined : Tag === "h1" ? "now" : ""}
      style={
        {
          "--fit-size": `${wide.size}cqi`,
          "--fit-size-narrow": `${narrow.size}cqi`,
        } as CSSProperties
      }
    >
      {!still && (
        <span className="sr-only">
          {lines.map((chunks) => chunks.join(" ")).join(" ")}
        </span>
      )}
      {lines.map((chunks, lineIndex) => {
        let offset = 0;
        return (
          <span
            key={chunks.join(" ")}
            className="fit__line"
            aria-hidden={!still || undefined}
          >
            {chunks.map((chunk) => {
              const start = offset;
              offset += chunk.length + 1;
              return (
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
                  {still ? chunk : drawLetters(chunk, lineIndex, start)}{" "}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
