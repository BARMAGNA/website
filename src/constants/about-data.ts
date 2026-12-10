export const aboutData = {
  label: "Who we are",
  heading: ["A team of builders.", "A studio in the making."],
  summary:
    "We started Barmagna in Egypt to build a software company together. We take on real client problems, build the tools people need to do their work, and carry what we learn into the next project.",
  location: "Based in Egypt",
} as const;

export const aboutTerminal = {
  commands: ["studio whoami", "studio build --list", "studio workflow"],
  outputs: {
    0: [
      "Barmagna · Independent team in Egypt",
      "Product design, frontend and backend",
    ],
    1: ["ERP systems · Mobile apps · Web services"],
    2: ["Understand the work → Prototype → Review → Release"],
  },
} as const;

export const aboutTiles = {
  terminal: {
    title: "Inside the studio",
    description:
      "We’re growing through client work and our own projects, taking what each of us learns back to the team.",
  },
  workflow: {
    title: "One team, from brief to release",
    description:
      "Design, frontend, and backend work from a shared brief. We turn it into a prototype, review what we build together, and document what ships.",
  },
  products: {
    title: "Software for day-to-day operations",
    description:
      "We build around specific jobs, like tracking inventory, helping field teams update records, and connecting the systems a business already uses.",
  },
  ai: {
    title: "AI in our workflow",
    description:
      "We use AI to compare approaches, draft prototypes, and suggest test cases. The team reviews and tests what goes into the release.",
  },
} as const;

export const aboutWorkflowDeliverables = [
  { title: "Product brief", items: ["User needs", "Project scope"] },
  { title: "Prototype", items: ["Core flows", "Team review"] },
  { title: "Release notes", items: ["What shipped", "Next steps"] },
] as const;
