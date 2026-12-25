import type { Metadata } from "next";
import Image from "next/image";
import { ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Button } from "@/components/ui/button";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import { projectSection } from "@/constants/layout-data";
import { getSketch } from "@/constants/project-sketches";
import { projects } from "@/constants/projects-data";
import { projectPage } from "@/constants/projects-page-data";

export const metadata: Metadata = {
  title: projectSection.label,
  description: projectSection.summary,
};

export default function ProjectsPage() {
  return (
    <PageFrame className="work">
      <header className="work__header wrap">
        <FitText as="h1" lines={projectPage.heading} />
        <CutText soft now delay={0.5} className="lead">
          {projectSection.summary}
        </CutText>
      </header>
      {/* One project stays open at a time; the browser handles the rest. */}
      <div className="work__bands">
        {projects.map((project, index) => {
          return (
            <details
              key={project.id}
              name="projects"
              open={index === 0}
              data-tone={getSketch(project.id)?.tone}
            >
              <summary className="wrap">
                <h2>{project.title}</h2>
                <span>{project.category}</span>
              </summary>
              <div className="work__open">
                <ViewTransition
                  name={`project-${project.id}`}
                  share="morph"
                  default="none"
                >
                  <div className="work__shot">
                    <Image
                      src={project.image.src}
                      alt={project.image.alt}
                      fill
                      sizes="(min-width: 64rem) 56vw, 92vw"
                    />
                  </div>
                </ViewTransition>
                <div className="work__copy">
                  <p className="lead">{project.summary}</p>
                  <p>{project.description}</p>
                  <Button
                    effect="charge"
                    tone="amber"
                    href={`/projects/${project.id}`}
                    aria-label={`${projectPage.open}: ${project.title}`}
                  >
                    {projectPage.open}
                  </Button>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </PageFrame>
  );
}
