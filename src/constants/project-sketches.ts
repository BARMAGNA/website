export type SketchTone = "sage" | "ivory" | "raised" | "slate" | "amber";

export type SketchId =
  "basic-diet" | "noor-elrahma" | "tof-ksa" | "ministry" | "bistro-bliss";

// A sketch acts out the idea of a project. It is not a product screenshot.
export const projectSketches: Readonly<
  Record<SketchId, { tone: SketchTone; hint: string; caption: string }>
> = {
  "basic-diet": {
    tone: "sage",
    hint: "Try it: plan a meal.",
    caption: "A week of meals, planned slot by slot.",
  },
  "noor-elrahma": {
    tone: "ivory",
    hint: "Try it: switch the language.",
    caption: "One donation, from the giver to the project.",
  },
  "tof-ksa": {
    tone: "raised",
    hint: "Try it: send someone through the door.",
    caption: "A sensor above a door, counting who comes in.",
  },
  ministry: {
    tone: "slate",
    hint: "Try it: pick a city.",
    caption: "Finding a place on the map before a phone number.",
  },
  "bistro-bliss": {
    tone: "amber",
    hint: "Try it: reserve a table.",
    caption: "The floor plan, table by table.",
  },
};

export const sketchNote = "A working sketch of the idea, not a screenshot.";

export function getSketch(id: string) {
  return id in projectSketches
    ? { id: id as SketchId, ...projectSketches[id as SketchId] }
    : null;
}
