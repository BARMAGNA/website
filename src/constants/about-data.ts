export const aboutData = {
  label: "Who we are",
  heading: ["A team of builders.", "A studio in the making."],
  headingLines: [
    ["A team", "of builders."],
    ["A studio in", "the making."],
  ],
  summary:
    "We started Barmagna in Egypt to build a software company together. We take on real client problems, build the tools people need to do their work, and carry what we learn into the next project.",
  location: "Based in Egypt",
  action: { label: "Meet the team", href: "/team" },
} as const;

export const nameStory = {
  arabic: "برمجنا",
  reading: "barmagna",
  meaning: "we programmed it",
  note: "Our name is an Arabic verb. It is what you say when the thing works and the team built it together.",
} as const;

// Meanings come from the approved brand identity board. `from` and `to` mark
// each letter inside the 2172 px wide wordmark.
export const nameLetters = {
  title: "Eight letters, eight parts of the job",
  summary:
    "Each letter of the wordmark hides a working part. Together they are what it takes to ship software.",
  letters: [
    {
      letter: "B",
      title: "Build",
      detail: "Development and engineering",
      from: 564,
      to: 745,
    },
    {
      letter: "A",
      title: "Analytics",
      detail: "Data, metrics and performance",
      from: 745,
      to: 940,
    },
    {
      letter: "R",
      title: "Code",
      detail: "Software, APIs and automation",
      from: 940,
      to: 1100,
    },
    {
      letter: "M",
      title: "Modular systems",
      detail: "Architecture that can grow",
      from: 1100,
      to: 1296,
    },
    {
      letter: "A",
      title: "Data",
      detail: "Databases and intelligence",
      from: 1296,
      to: 1482,
    },
    {
      letter: "G",
      title: "Media",
      detail: "Creation, media and workflows",
      from: 1482,
      to: 1649,
    },
    {
      letter: "N",
      title: "Network",
      detail: "Integrations and connected services",
      from: 1649,
      to: 1829,
    },
    {
      letter: "A",
      title: "Applications",
      detail: "Digital products and platforms",
      from: 1829,
      to: 2040,
    },
  ],
} as const;

export const aboutPrinciples = {
  title: "How we think",
  items: [
    {
      title: "Learn by building",
      detail:
        "We apply what we know to real problems, look at the result, and improve it.",
    },
    {
      title: "Build as a team",
      detail:
        "We share what we know, respect each discipline, and own the outcome together.",
    },
    {
      title: "Engineer with purpose",
      detail:
        "The solution should fit the problem. We don’t add complexity for its own sake.",
    },
    {
      title: "Stay curious",
      detail: "We try new ideas and tools where they make the result better.",
    },
    {
      title: "Be honest",
      detail:
        "We say what we can do, what we can’t, and where a project really stands.",
    },
    {
      title: "Think long term",
      detail:
        "We prefer software people can maintain and adapt over a short-lived demo.",
    },
  ],
} as const;

export const aboutAi = {
  title: "AI in our workflow",
  halves: [
    {
      title: "AI drafts",
      detail:
        "We use it to compare approaches, draft prototypes and suggest test cases.",
    },
    {
      title: "People decide",
      detail: "The team reviews and tests what goes into the release.",
    },
  ],
} as const;

export const aboutProcess = {
  title: "How a project moves",
  steps: [
    {
      title: "Understand the work",
      detail:
        "Design, frontend and backend start from one shared brief: who it is for and what is in scope.",
    },
    {
      title: "Prototype",
      detail:
        "We build the core flows early, so there is something real to react to.",
    },
    {
      title: "Review",
      detail: "We go through what we built together, then test it.",
    },
    {
      title: "Release",
      detail: "We document what shipped and what comes next.",
    },
  ],
} as const;

export const aboutCore = {
  title: "Software for day-to-day operations",
  detail:
    "We build around specific jobs, like tracking inventory, helping field teams update records, and connecting the systems a business already uses.",
  products: [
    { title: "ERP systems", detail: "Inventory & operations" },
    { title: "Mobile apps", detail: "Customer & team workflows" },
    { title: "Web services", detail: "Applications & APIs" },
  ],
} as const;

export const aboutStudio = {
  title: "Inside the studio",
  detail:
    "We’re growing through client work and our own projects, taking what each of us learns back to the team.",
  brief: "One team, from brief to release",
  briefDetail:
    "Design, frontend, and backend work from a shared brief. We turn it into a prototype, review what we build together, and document what ships.",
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

export const aboutWorkflowDeliverables = [
  { title: "Product brief", items: ["User needs", "Project scope"] },
  { title: "Prototype", items: ["Core flows", "Team review"] },
  { title: "Release notes", items: ["What shipped", "Next steps"] },
] as const;

export const aboutWorkflow = {
  hub: "Shared brief",
  disciplines: [
    { label: "Design", icon: "design" },
    { label: "Frontend", icon: "frontend" },
    { label: "Backend", icon: "backend" },
  ],
} as const;
