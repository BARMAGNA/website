import type { ImageAsset } from "./projects-data";
import serviceSeed from "./services.json";

export type Service = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: ImageAsset;
  deliverables: readonly string[];
};

export const services: readonly Service[] = serviceSeed;
