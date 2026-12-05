import BlurText from "@/components/ui/blur-text";
import TechText from "@/components/ui/tech-text";
import { heroData } from "@/constants/hero-data";

export function HeroHeading({ effectsEnabled }: { effectsEnabled: boolean }) {
  return (
    <>
      <h1 className="hero-title" id="hero-title" data-hero-reveal>
        <span className="hero-title__line">
          <span className="hero-title__fallback">{heroData.title}</span>
          {effectsEnabled && (
            <span className="hero-title__canvas" aria-hidden="true">
              <TechText
                text={heroData.title}
                color="#f3f1e8"
                accentColor="#b8d8c3"
                fontWeight={660}
                fontSize={158}
                letterSpacing={-0.055}
                specks={4}
                selection={false}
                labels={false}
                draggable={false}
                clickKick={false}
                sweep={false}
                intro="assemble"
                introDuration={1.12}
              />
            </span>
          )}
        </span>{" "}
        <span className="hero-title__accent">{heroData.accent}</span>
      </h1>
      {effectsEnabled ? (
        <BlurText
          className="hero__description"
          text={heroData.description}
          animateBy="words"
          direction="bottom"
          trigger="view"
          delay={30}
          stepDuration={0.27}
          distance={10}
          blur={5}
        />
      ) : (
        <p className="hero__description">{heroData.description}</p>
      )}
    </>
  );
}
