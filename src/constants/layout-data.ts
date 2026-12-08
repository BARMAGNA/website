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
    title: "Projects",
    summary:
      "This website is one of our team projects. Follow its development on GitHub.",
    intro:
      "Explore the work we've built together, starting with the site you're on.",
    link: {
      label: "Website repository",
      href: "https://github.com/BARMAGNA/website",
    },
  },
  {
    slug: "services",
    title: "Services",
    summary:
      "Design, engineering and production for digital products and the systems behind them.",
    intro:
      "From customer-facing apps to the tools your team uses every day, we can help you design, build, and connect the pieces.",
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

export const studioServices = [
  {
    id: "service-products",
    label: "Web & mobile applications",
    description:
      "Customer-facing products and internal tools, from the first workflow to release.",
  },
  {
    id: "service-systems",
    label: "APIs & backend systems",
    description:
      "Connect platforms, design data flows, and build the services your product depends on.",
  },
  {
    id: "service-automation",
    label: "AI & automation",
    description:
      "Automate recurring work with workflows your team can understand and review.",
  },
  {
    id: "service-motion",
    label: "Motion & digital production",
    description: "Interactive visuals, 3D, and motion for digital experiences.",
  },
] as const;
import { aboutData } from "@/constants/about-data";
