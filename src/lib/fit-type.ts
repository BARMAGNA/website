import metrics from "./archivo-advances.json";

// Archivo can be drawn between these widths. The table holds each character's
// advance (thousandths of an em, weight 600) at the measured widths.
const stops: readonly number[] = metrics.stops;
const advances: Readonly<Record<string, readonly number[]>> = metrics.advances;
const narrowest = stops[0];
const widest = stops[stops.length - 1];
const tracking = -0.022;

/** The length of a line in em when it is drawn at `width`. */
export function lineLength(text: string, width: number) {
  const upper = Math.max(
    1,
    stops.findIndex((stop) => stop >= width),
  );
  const share = (width - stops[upper - 1]) / (stops[upper] - stops[upper - 1]);
  let total = 0;
  for (const character of text) {
    const steps = advances[character] ?? advances.n;
    total += steps[upper - 1] + (steps[upper] - steps[upper - 1]) * share;
  }
  return total / 1000 + text.length * tracking;
}

function widthFor(text: string, length: number) {
  let low = narrowest;
  let high = widest;
  for (let step = 0; step < 14; step += 1) {
    const middle = (low + high) / 2;
    if (lineLength(text, middle) < length) low = middle;
    else high = middle;
  }
  return Math.round(low * 10) / 10;
}

/**
 * Fits one line into `length` em: as wide as Archivo goes, and scaled down only
 * when even the narrowest width is too long.
 */
export function fitName(text: string, length: number) {
  const shortest = lineLength(text, narrowest);
  return {
    width: widthFor(text, length),
    scale: Math.round(Math.min(1, length / shortest) * 1000) / 1000,
  };
}

/**
 * Finds one font size at which every line fills the same measure, each with
 * its own width. Runs while the page is prerendered, so nothing shifts later.
 *
 * `size` is a percentage of the container width (cqi). `minimumLength` (in em)
 * keeps short text from becoming enormous; it then stops short of the edge.
 */
export function fitLines(lines: readonly string[], minimumLength = 0) {
  const shortest = Math.min(...lines.map((line) => lineLength(line, widest)));
  const longest = Math.max(...lines.map((line) => lineLength(line, narrowest)));
  const length = Math.max(shortest, longest, minimumLength);
  return {
    size: Math.round((100 / length) * 100) / 100,
    widths: lines.map((line) => widthFor(line, length)),
  };
}
