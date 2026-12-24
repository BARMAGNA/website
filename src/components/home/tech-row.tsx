"use client";

import Image from "next/image";
import { technologyGroups } from "@/constants/technology-data";
import { useHeroRotation } from "@/hooks/use-hero-rotation";

/** The tools we use, one group at a time. The full list is on Services. */
export function TechRow({ label }: { label: string }) {
  const { ref, index } = useHeroRotation(technologyGroups.length, 5200, true);
  const group = technologyGroups[index];

  return (
    <div ref={ref} className="tech wrap">
      <p className="sr-only">
        {label}:{" "}
        {technologyGroups
          .flatMap(({ logos }) => logos.map(({ name }) => name))
          .join(", ")}
      </p>
      <p aria-hidden="true">{group.label}</p>
      <ul key={group.label} aria-hidden="true">
        {group.logos.map(({ name, icon }) => (
          <li key={icon}>
            <Image
              src={`/tech/${icon}.svg`}
              alt=""
              width={24}
              height={24}
              unoptimized
            />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
