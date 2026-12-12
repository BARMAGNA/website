import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import ScrollStack, { ScrollStackItem } from "@/components/ui/scroll-stack";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { projectSection } from "@/constants/layout-data";
import { projects } from "@/constants/projects-data";

export function ProjectsSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const displayedProjects = standalone ? projects : projects.slice(0, 3);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="studio-about studio-projects"
      data-standalone={standalone}
    >
      <header className="studio-about__header">
        <SectionBackdrop text={projectSection.label} />
        <span className="studio-about__eyebrow">{projectSection.label}</span>
        <SectionHeading
          id="projects-title"
          lines={projectSection.heading}
          as={standalone ? "h1" : "h2"}
        />
        <p>{projectSection.summary}</p>
      </header>
      <ScrollStack
        className="studio-projects__deck"
        useWindowScroll
        smoothScroll={false}
        motionQuery="(min-width: 64rem) and (min-height: 46rem)"
        stackPosition="112px"
        itemDistance={46}
        itemStackDistance={12}
        itemScale={0.035}
        baseScale={0.86}
        dimAmount={0.23}
        tiltAmount={2}
        rotationAmount={0.45}
        holdDistance={48}
      >
        {displayedProjects.map((project) => (
          <ScrollStackItem key={project.id}>
            <ProjectCard project={project} />
          </ScrollStackItem>
        ))}
      </ScrollStack>
      {!standalone && displayedProjects.length < projects.length && (
        <div className="studio-projects__footer">
          <Link href="/projects">
            View all projects <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
