import { TeamDirectory } from "@/components/team/team-directory";
import FadeContent from "@/components/ui/fade-content";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { teamSection } from "@/constants/layout-data";

export function TeamSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className="studio-about w-full"
      data-standalone={standalone}
    >
      <header className="studio-container studio-about__header">
        <SectionBackdrop text="TEAM" />
        <SectionHeading
          id="team-title"
          lines={[teamSection.title]}
          as={standalone ? "h1" : "h2"}
        />
        <FadeContent as="p" delay={0.1}>
          {teamSection.summary}
        </FadeContent>
      </header>
      <FadeContent blur={false}>
        <TeamDirectory />
      </FadeContent>
    </section>
  );
}
