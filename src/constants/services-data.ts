import type { ImageAsset } from "./projects-data";
import serviceSeed from "./services.json";

export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  problem: string;
  description: string;
  image: ImageAsset;
  deliverables: readonly string[];
};

export const services: readonly Service[] = serviceSeed;

export const serviceAreas = [
  {
    id: "area-products",
    title: "Web & mobile",
    summary:
      "Websites, applications and dashboards shaped around the people who use them.",
    services: ["service-websites", "service-products", "service-mobile"],
  },
  {
    id: "area-systems",
    title: "Systems & APIs",
    summary:
      "The backend, data and operations software a business depends on every day.",
    services: ["service-erp", "service-systems"],
  },
  {
    id: "area-automation",
    title: "AI & automation",
    summary:
      "Less manual work between tools, with a person reviewing what matters.",
    services: ["service-workflows", "service-automation"],
  },
  {
    id: "area-motion",
    title: "Motion & production",
    summary:
      "Movement, 3D and video that explain a product instead of decorating it.",
    services: ["service-motion", "service-production"],
  },
] as const;

export const servicesPage = {
  heading: [["What do you"], ["need built?"]],
  summary:
    "Pick the closest starting point. Most projects end up using more than one.",
  areas: "Service areas",
  tools: "What we build with",
  discuss: "Discuss this",
} as const;

export function getServices(ids: readonly string[]) {
  return services.filter(({ id }) => ids.includes(id));
}
