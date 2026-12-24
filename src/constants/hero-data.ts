export const heroData = {
  heading: [
    ["We build", "software"],
    ["that fits", "your work."],
  ],
  summary:
    "We design and build web and mobile apps, connect your systems, and automate repetitive work.",
  primary: { label: "Explore our work", href: "/projects" },
  secondary: { label: "Our services", href: "/services" },
  technology: "What we build with",
} as const;

/** Where the planet's routes start: Cairo. */
export const globeOrigin = { lat: 30.044, lng: 31.236 } as const;

/** Illustrative destinations for the planet, not client locations. */
export const globeRoutes = [
  { lat: 24.7136, lng: 46.6753, altitude: 0.17, color: "#e9ab59" },
  { lat: 52.2297, lng: 21.0122, altitude: 0.24, color: "#b9e1c4" },
  { lat: 51.507, lng: -0.128, altitude: 0.22, color: "#a9cbb3" },
  { lat: 48.857, lng: 2.352, altitude: 0.2, color: "#93c7ac" },
  { lat: 6.524, lng: 3.379, altitude: 0.2, color: "#e9ab59" },
  { lat: -1.292, lng: 36.822, altitude: 0.2, color: "#a9cbb3" },
  { lat: -33.925, lng: 18.424, altitude: 0.28, color: "#93c7ac" },
  { lat: 40.713, lng: -74.006, altitude: 0.33, color: "#b9e1c4" },
  { lat: 37.775, lng: -122.419, altitude: 0.39, color: "#d8a363" },
] as const;
