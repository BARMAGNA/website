"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import {
  usePageEntrance,
  useVisualsWarm,
} from "@/components/layouts/page-entrance";
import { HeroBackground } from "@/components/hero/hero-background";
import { HeroDiscipline } from "@/components/hero/hero-discipline";
import { HeroGlobe } from "@/components/hero/hero-globe";
import { HeroHeading } from "@/components/hero/hero-heading";
import { HeroTechnologyCloud } from "@/components/hero/hero-technology-cloud";
import { TactileButton } from "@/components/ui/shader-button";
import { heroData } from "@/constants/hero-data";
import { cn } from "@/lib/utils";

const heroActionClassName =
  "h-11 gap-2 rounded-xl px-3.5 text-xs whitespace-nowrap sm:px-4 md:h-12 md:px-5 md:text-sm [&_svg]:size-3.5 md:[&_svg]:size-4";

export function Hero() {
  const phase = usePageEntrance();
  const effectsEnabled = phase === "scene" || phase === "ready";
  const visualsWarm = useVisualsWarm();
  const sceneEnabled = effectsEnabled || (phase === "intro" && visualsWarm);
  const horizonRef = useRef<HTMLDivElement>(null);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <HeroBackground effectsEnabled={sceneEnabled} horizonRef={horizonRef} />
      <div className="hero__stage">
        <div className="studio-container hero__content">
          <HeroDiscipline effectsEnabled={effectsEnabled} />
          <HeroHeading effectsEnabled={effectsEnabled} />
          <div className="hero__actions">
            <TactileButton
              data-hero-action
              href={heroData.primary.href}
              className={heroActionClassName}
            >
              {heroData.primary.label} <ArrowUpRight aria-hidden="true" />
            </TactileButton>
            <Link
              data-hero-action
              className={cn("hero__secondary", heroActionClassName)}
              href={heroData.secondary.href}
            >
              {heroData.secondary.label} <ArrowDownRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <HeroGlobe effectsEnabled={sceneEnabled} horizonRef={horizonRef} />
      </div>
      <HeroTechnologyCloud effectsEnabled={effectsEnabled} />
    </section>
  );
}
