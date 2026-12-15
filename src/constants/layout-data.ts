import { aboutData } from "@/constants/about-data";

export const brandWordmarkUrl =
  "https://res.cloudinary.com/skv3wekt/image/upload/v1797356328/barmagna-logo-light.png";

export const projectSection = {
  label: "Projects",
  heading: ["Software in practice.", "The work behind it."],
  summary:
    "Explore the products our members have worked on, from operations dashboards to public platforms.",
} as const;

export const serviceSection = {
  label: "Services",
  heading: ["Build the product.", "Connect the systems."],
  summary:
    "We design web and mobile products, build the systems behind them, and use automation and motion where they help people work.",
} as const;

export const navData = [
  { label: "Home", href: "/" },
  { label: "Who we are", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Meet the team", href: "/team" },
  { label: "Contact", href: "/contact" },
] as const;

export const heroDisciplines = [
  "Software engineering studio",
  "Web & mobile applications",
  "APIs & connected systems",
  "AI & workflow automation",
  "Motion & digital production",
] as const;

export const heroDescriptions = [
  "We design and build web and mobile apps, connect your systems, and automate repetitive work.",
  "We turn early ideas into web and mobile products your customers and team can use every day.",
  "We build APIs that keep your tools in sync and automate the handoffs between them.",
] as const;

export const technologyGroups: readonly {
  label: string;
  logos: readonly { name: string; icon: string }[];
}[] = [
  {
    label: "Web",
    logos: [
      { name: "Next.js", icon: "nextdotjs" },
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "shadcn/ui", icon: "shadcnui" },
    ],
  },
  {
    label: "Mobile",
    logos: [
      { name: "Expo", icon: "expo" },
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
      { name: "Swift", icon: "swift" },
      { name: "Kotlin", icon: "kotlin" },
    ],
  },
  {
    label: "Backend",
    logos: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Python", icon: "python" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Redis", icon: "redis" },
      { name: "Docker", icon: "docker" },
    ],
  },
  {
    label: "AI & automation",
    logos: [
      { name: "n8n", icon: "n8n" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Supabase", icon: "supabase" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Hugging Face", icon: "huggingface" },
    ],
  },
  {
    label: "3D & motion",
    logos: [
      { name: "Three.js", icon: "threedotjs" },
      { name: "Blender", icon: "blender" },
      { name: "GSAP", icon: "gsap" },
      { name: "WebGL", icon: "webgl" },
      { name: "OpenGL", icon: "opengl" },
    ],
  },
  {
    label: "Production",
    logos: [
      { name: "Figma", icon: "figma" },
      { name: "DaVinci Resolve", icon: "davinciresolve" },
      { name: "ESLint", icon: "eslint" },
      { name: "Zod", icon: "zod" },
      { name: "React Hook Form", icon: "reacthookform" },
    ],
  },
];

export const studioPages = [
  {
    slug: "about",
    title: aboutData.label,
    summary: aboutData.summary,
  },
  {
    slug: "projects",
    title: projectSection.label,
    summary: projectSection.summary,
  },
  {
    slug: "services",
    title: serviceSection.label,
    summary: serviceSection.summary,
  },
  {
    slug: "team",
    title: "Meet the team",
    summary:
      "We bring together frontend, backend and creative disciplines to design and build as one team.",
    intro:
      "Our work spans product interfaces, software systems, and creative production.",
  },
  {
    slug: "contact",
    title: "Contact",
    summary: "Tell us what you want to build or where you need a hand.",
    intro: "Find Barmagna on GitHub for our public projects and team profile.",
    link: { label: "Barmagna on GitHub", href: "https://github.com/BARMAGNA" },
  },
] as const;
