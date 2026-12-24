import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Sketch } from "@/components/sketches/sketch";
import { FitText } from "@/components/ui/fit-text";
import { projectSection } from "@/constants/layout-data";
import { getSketch, sketchNote } from "@/constants/project-sketches";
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
        <p className="lead">{projectSection.summary}</p>
      </header>
      {/* One project stays open at a time; the browser handles the rest. */}
      <div className="work__bands">
        {projects.map((project, index) => {
          const sketch = getSketch(project.id);
          return (
            <details
              key={project.id}
              name="projects"
              open={index === 0}
              data-tone={sketch?.tone}
            >
              <summary className="wrap">
                <h2>{project.title}</h2>
                <span>{project.category}</span>
              </summary>
              <div className="work__open">
                {sketch && (
                  <ViewTransition
                    name={`project-${project.id}`}
                    share="morph"
                    default="none"
                  >
                    <div className="work__sketch">
                      <Sketch id={sketch.id} />
                    </div>
                  </ViewTransition>
                )}
                <div className="work__copy">
                  <p className="lead">{project.summary}</p>
                  <p>{project.description}</p>
                  <Link
                    href={`/projects/${project.id}`}
                    className="button"
                    aria-label={`${projectPage.open}: ${project.title}`}
                  >
                    {projectPage.open}
                  </Link>
                  {sketch && <small>{sketch.hint}</small>}
                </div>
              </div>
            </details>
          );
        })}
      </div>
      <p className="work__note wrap muted">{sketchNote}</p>
    </PageFrame>
  );
}
