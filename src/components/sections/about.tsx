import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { StudioWorkflow } from "@/components/about/studio-workflow";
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
        <p>{aboutData.label}</p>
        <SectionHeading
          id="about-title"
          lines={aboutData.heading}
          as={standalone ? "h1" : "h2"}
        />
      </header>
      <div className="studio-about__grid">
        <div className="studio-about__story">
          <p className="studio-about__lead">{aboutData.summary}</p>
          <p>{aboutData.story}</p>
          <div className="studio-about__footer">
            <span>
              <MapPin size={16} aria-hidden="true" /> {aboutData.location}
            </span>
            <Link href="/team">
              Meet the team <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <StudioWorkflow />
      </div>
    </section>
  );
}
