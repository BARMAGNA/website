import Shuffle from "@/components/ui/shuffle";
import { heroDisciplines } from "@/constants/layout-data";
import { useHeroRotation } from "@/hooks/use-hero-rotation";

export function HeroDiscipline({
  effectsEnabled,
}: {
  effectsEnabled: boolean;
}) {
  const { ref, index } = useHeroRotation(
    heroDisciplines.length,
    4300,
    effectsEnabled,
  );
  const text = heroDisciplines[index];

  return (
    <div className="hero__discipline" ref={ref} data-hero-reveal>
      <span className="sr-only">{heroDisciplines[0]}</span>
      <span aria-hidden="true" data-hero-discipline={text}>
        {effectsEnabled ? (
          <Shuffle
            key={text}
            text={text}
            tag="span"
            effect="slide"
            shuffleDirection="up"
            duration={0.34}
            stagger={0.018}
            animationMode="sequence"
            scrambleCharset="0123456789"
            rootMargin="0px"
            triggerOnHover={false}
          />
        ) : (
          text
        )}
      </span>
    </div>
  );
}
