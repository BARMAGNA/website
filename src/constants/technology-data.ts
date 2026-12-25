/** Icons in `public/tech` for tools that are not listed below. */
const otherIcons: Readonly<Record<string, string>> = {
  HTML: "html5",
  CSS: "css",
  JavaScript: "javascript",
  Express: "express",
  NestJS: "nestjs",
  "Claude Code": "claude",
  Cursor: "cursor",
  Laravel: "laravel",
  PHP: "php",
};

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

/** The icon of a technology, when there is one. "React.js" finds "React". */
export function getTechnologyIcon(name: string) {
  const logos = technologyGroups.flatMap((group) => group.logos);
  return (
    logos.find((logo) => [logo.name, `${logo.name}.js`].includes(name))?.icon ??
    otherIcons[name]
  );
}
