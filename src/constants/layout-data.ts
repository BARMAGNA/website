const brandImages = "https://res.cloudinary.com/skv3wekt/image/upload";

export const brandWordmark = {
  light: {
    src: `${brandImages}/v1797356328/barmagna-logo-light.png`,
    width: 165,
    height: 55,
  },
  dark: {
    src: `${brandImages}/barmagna-logo-dark.png`,
    width: 2172,
    height: 724,
  },
} as const;

export const introData = {
  src: "/intro/barmagna.mp4",
  // The same film staged for an upright screen.
  uprightSrc: "/intro/barmagna-portrait.mp4",
  speed: 1.16,
  startLimit: 6000,
  limit: 12000,
  label: "Barmagna introduction",
  skip: "Skip intro",
} as const;

export const layoutLabels = {
  skip: "Skip to content",
  home: "Barmagna home",
  mainNavigation: "Main navigation",
  footerNavigation: "Footer",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  backToTop: "Back to top",
} as const;

export const notFoundPage = {
  title: "Page not found",
  heading: [["Nothing", "here."]],
  text: "This page does not exist, or its address has changed.",
  action: "Go to the home page",
} as const;

export const projectSection = {
  label: "Projects",
  heading: ["Software in practice.", "The work behind it."],
  summary:
    "Explore the products our members have worked on, from operations dashboards to public platforms.",
  action: { label: "View all projects", href: "/projects" },
} as const;

export const serviceSection = {
  label: "Services",
  heading: ["Build the product.", "Connect the systems."],
  summary:
    "We design web and mobile products, build the systems behind them, and use automation and motion where they help people work.",
  wheel: { label: "Our services", action: "View" },
  action: { label: "Discuss your project", href: "/contact" },
} as const;

export const navData = [
  { label: "Home", href: "/" },
  { label: "Who we are", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Meet the team", href: "/team" },
  { label: "Contact", href: "/contact" },
] as const;

export const navAction = { label: "Let’s talk", href: "/contact" } as const;

export const footerData = {
  pages: "Pages",
  services: "Services",
  projects: "Projects",
  contact: "Contact",
  location: "Based in Egypt",
  line: "Web products, systems, and digital experiences.",
} as const;

export const teamSection = {
  title: "Meet the team",
  summary:
    "We bring together frontend, backend and creative disciplines to design and build as one team.",
  heading: [["Meet the team"]],
  badges: "Team badges",
  caption: "Select a badge to see the person behind it.",
  viewProfile: "View profile",
  lead: "Team leader",
  action: { label: "Meet the team", href: "/team" },
  credits: "Who built what",
  profile: {
    back: "All the team",
    skills: "Works with",
    projects: "Worked on",
    location: "Based in",
    projectCount: "Projects",
    fields: "Kinds of work",
    expertise: "Everything I bring",
    others: "The rest of the team",
  },
} as const;

export const siteMetadata = {
  title: "BARMAGNA",
  description:
    "Barmagna builds web products, systems, and digital experiences.",
  // The light wordmark on brand graphite, sized for link previews.
  image: {
    url: "https://res.cloudinary.com/skv3wekt/image/upload/c_pad,w_1200,h_630,b_rgb:0f1114/v1797356328/barmagna-logo-light.png",
    width: 1200,
    height: 630,
    alt: "BARMAGNA",
  },
} as const;

export const brandSymbol = {
  src: "https://res.cloudinary.com/skv3wekt/image/upload/v1797356328/barmagna-symbol.png",
  width: 72,
  height: 72,
} as const;
