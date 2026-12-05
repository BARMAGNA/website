export const heroData = {
  title: "We build software",
  accent: "that fits your work.",
  description:
    "From web and mobile apps to APIs and automation, we build the software behind the way your team works.",
  primary: { label: "Explore our work", href: "/projects" },
  secondary: { label: "Our services", href: "/services" },
} as const;

export const globeOrigin = { lat: 30.044, lng: 31.236 };

// Illustrative network destinations for the globe scene.
export const globeDestinations = [
  {
    name: "Riyadh",
    lat: 24.7136,
    lng: 46.6753,
    altitude: 0.17,
    color: "#e9ab59",
  },
  {
    name: "Warsaw",
    lat: 52.2297,
    lng: 21.0122,
    altitude: 0.24,
    color: "#b9e1c4",
  },
  {
    name: "London",
    lat: 51.507,
    lng: -0.128,
    altitude: 0.22,
    color: "#a9cbb3",
  },
  { name: "Paris", lat: 48.857, lng: 2.352, altitude: 0.2, color: "#93c7ac" },
  { name: "Lagos", lat: 6.524, lng: 3.379, altitude: 0.2, color: "#e9ab59" },
  {
    name: "Nairobi",
    lat: -1.292,
    lng: 36.822,
    altitude: 0.2,
    color: "#a9cbb3",
  },
  {
    name: "Cape Town",
    lat: -33.925,
    lng: 18.424,
    altitude: 0.28,
    color: "#93c7ac",
  },
  {
    name: "New York",
    lat: 40.713,
    lng: -74.006,
    altitude: 0.33,
    color: "#b9e1c4",
  },
  {
    name: "San Francisco",
    lat: 37.775,
    lng: -122.419,
    altitude: 0.39,
    color: "#d8a363",
  },
] as const;
