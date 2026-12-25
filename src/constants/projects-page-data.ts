/** The colour each project's band opens on. */
export const projectTones: Readonly<Partial<Record<string, string>>> = {
  "basic-diet": "sage",
  "noor-elrahma": "ivory",
  "tof-ksa": "raised",
  ministry: "slate",
  "bistro-bliss": "amber",
};

export const projectPage = {
  heading: [["Software"], ["in practice."]],
  back: "All projects",
  facts: {
    category: "Type",
    technologies: "Built with",
    credits: "Our people",
  },
  links: "Links",
  highlights: "What it covers",
  repository: "View the code",
  overview: "GitHub organization",
  live: "Open the live site",
  next: "Next project",
  open: "Open the project",
} as const;
