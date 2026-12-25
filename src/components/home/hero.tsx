import Link from "next/link";
import { HeroLight } from "@/components/home/hero-light";
import { TechRow } from "@/components/home/tech-row";
import { Button } from "@/components/ui/button";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import { aboutData, nameStory } from "@/constants/about-data";
import { heroData } from "@/constants/hero-data";

/**
 * The opening. Large type sits on a layer behind the planet and everything to
 * read or press on a layer in front, so the planet can pass between them.
 */
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title" data-planet-hero>
      <div className="hero__back" data-planet-stage>
        <HeroLight />
        <div className="hero__title">
          <FitText
            as="h1"
            id="hero-title"
            lines={heroData.heading}
            litLine={1}
          />
        </div>
        <p className="hero__name" lang="ar" dir="rtl">
          <span data-planet-name>{nameStory.arabic}</span>
        </p>
      </div>
      <div className="hero__front">
        <div className="hero__scene">
          <div className="hero__intro" data-planet-copy>
            {/* Keeps the space of the title, which is on the other layer. */}
            <div className="hero__title" aria-hidden="true">
              <FitText as="p" lines={heroData.heading} still />
            </div>
            <CutText soft now delay={0.75} className="lead">
              {heroData.summary}
            </CutText>
            <div>
              <Button href={heroData.primary.href} tone="amber">
                {heroData.primary.label}
              </Button>
              <Button href={heroData.secondary.href} effect="charge">
                {heroData.secondary.label}
              </Button>
            </div>
          </div>
          <TechRow label={heroData.technology} />
        </div>
        <div className="hero__meaning wrap">
          <p>
            <em>{nameStory.reading}</em>, {nameStory.meaning}
          </p>
          <div>
            <h2>{aboutData.heading.join(" ")}</h2>
            <p>{aboutData.summary}</p>
            <Link href="/about" className="link">
              {aboutData.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
