import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { AboutBento } from "@/components/about/about-bento";
import FadeContent from "@/components/ui/fade-content";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutData } from "@/constants/about-data";

export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="studio-about"
      data-standalone={standalone}
    >
      <header className="studio-about__header">
        <SectionBackdrop text={aboutData.label} />
        <FadeContent as="span" className="studio-about__eyebrow">
          {aboutData.label}
        </FadeContent>
        <SectionHeading
          id="about-title"
          lines={aboutData.heading}
          as={standalone ? "h1" : "h2"}
        />
        <FadeContent as="p" delay={0.1}>
          {aboutData.summary}
        </FadeContent>
      </header>
      <AboutBento />
      <FadeContent className="studio-about__footer">
        <span>
          <MapPin size={16} aria-hidden="true" /> {aboutData.location}
        </span>
        <Link href="/team">
          Meet the team <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </FadeContent>
    </section>
  );
}
