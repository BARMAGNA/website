import { GradientText } from "@/components/ui/gradient-text";
import TechText from "@/components/ui/tech-text";
import { heroData } from "@/constants/hero-data";
import { heroDescriptions } from "@/constants/layout-data";
import { useHeroRotation } from "@/hooks/use-hero-rotation";

export function HeroHeading({ effectsEnabled }: { effectsEnabled: boolean }) {
  const { ref, index } = useHeroRotation(
    heroDescriptions.length,
    7600,
    effectsEnabled,
  );

  return (
    <>
      <h1 className="hero-title" id="hero-title" data-hero-reveal>
        <span className="hero-title__line">
          <span className="hero-title__fallback">{heroData.title}</span>
          {effectsEnabled && (
            <span className="hero-title__canvas" aria-hidden="true">
              <TechText
                text={heroData.title}
                fontWeight={660}
                fontSize={158}
                letterSpacing={-0.055}
              />
            </span>
          )}
        </span>{" "}
        <span className="hero-title__accent">
          <GradientText
            colors={[
              "var(--brand-sage)",
              "var(--brand-ivory)",
              "color-mix(in oklab, var(--brand-amber) 74%, var(--brand-ivory))",
              "color-mix(in oklab, var(--brand-sage) 62%, var(--brand-ivory))",
            ]}
            animated={effectsEnabled}
          >
            {heroData.accent}
          </GradientText>
        </span>
      </h1>
      <div className="hero__description" ref={ref} data-hero-reveal>
        <p className="sr-only">{heroDescriptions[0]}</p>
        {heroDescriptions.map((description, position) => (
          <p
            key={description}
            aria-hidden="true"
            data-active={position === index}
          >
            {description}
          </p>
        ))}
      </div>
    </>
  );
}
