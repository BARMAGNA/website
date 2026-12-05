"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { HeroBackground } from "@/components/hero/hero-background";
import { HeroDiscipline } from "@/components/hero/hero-discipline";
import { HeroGlobe } from "@/components/hero/hero-globe";
import { HeroHeading } from "@/components/hero/hero-heading";
import { HeroTechnologyCloud } from "@/components/hero/hero-technology-cloud";
import { TactileButton } from "@/components/ui/shader-button";
import { heroData } from "@/constants/hero-data";
import { useHeroAnimation } from "@/hooks/use-hero-animation";

export function Hero() {
  const { sectionRef, effectsEnabled } = useHeroAnimation();
  const horizonRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="hero"
      aria-labelledby="hero-title"
    >
      <HeroBackground effectsEnabled={effectsEnabled} horizonRef={horizonRef} />
      <div className="hero__stage">
        <div className="studio-container hero__content">
          <HeroDiscipline effectsEnabled={effectsEnabled} />
          <HeroHeading effectsEnabled={effectsEnabled} />
          <div className="hero__actions" data-hero-reveal>
            <TactileButton
              href={heroData.primary.href}
              className="h-12 rounded-xl px-5 sm:h-14 sm:px-6"
            >
              {heroData.primary.label}{" "}
              <ArrowUpRight size={17} aria-hidden="true" />
            </TactileButton>
            <Link className="hero__secondary" href={heroData.secondary.href}>
              {heroData.secondary.label}{" "}
              <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <HeroGlobe effectsEnabled={effectsEnabled} horizonRef={horizonRef} />
      </div>
      <HeroTechnologyCloud effectsEnabled={effectsEnabled} />
    </section>
  );
}
