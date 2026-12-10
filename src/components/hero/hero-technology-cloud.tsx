import Image from "next/image";
import { technologyGroups } from "@/constants/layout-data";
import { useHeroRotation } from "@/hooks/use-hero-rotation";

export function HeroTechnologyCloud({
  effectsEnabled,
}: {
  effectsEnabled: boolean;
}) {
  const { ref, index } = useHeroRotation(
    technologyGroups.length,
    5200,
    effectsEnabled,
  );
  const group = technologyGroups[index];

  return (
    <div className="hero-stack" ref={ref} data-hero-technology>
      <p className="hero-stack__label" data-hero-technology-item>
        Technology stack
        <span aria-hidden="true">{group.label}</span>
      </p>
      <ul className="sr-only" aria-label="Technology stack">
        {technologyGroups
          .flatMap(({ logos }) => logos)
          .map(({ name, icon }) => (
            <li key={icon}>{name}</li>
          ))}
      </ul>
      <ul
        className="hero-stack__logos"
        key={index}
        aria-hidden="true"
        data-technology-group={index}
      >
        {group.logos.map(({ name, icon }) => (
          <li key={icon} data-hero-technology-item>
            <Image
              alt=""
              src={`/tech/${icon}.svg`}
              width={25}
              height={25}
              className="hero-stack__mark"
            />
            <span>{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
