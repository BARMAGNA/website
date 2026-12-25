import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { Reel } from "@/components/home/reel";
import { CutText } from "@/components/ui/cut-text";
import { projectSection } from "@/constants/layout-data";
import { projects } from "@/constants/projects-data";
import { projectPage } from "@/constants/projects-page-data";
import { fitName } from "@/lib/fit-type";

/**
 * Five projects on one long folded sheet. On a large screen the page pulls the
 * sheet sideways; elsewhere it opens downwards.
 */
export function ProjectStrip() {
  return (
    <Reel className="reel" labelledBy="projects-title" count={projects.length}>
      <div className="reel__stage">
        <div className="reel__track">
          <header className="reel__intro">
            <h2 id="projects-title">
              {projectSection.heading.map((line, index) => (
                <CutText key={line} as="span" delay={index * 0.3}>
                  {line}
                </CutText>
              ))}
            </h2>
            <CutText soft delay={0.7} className="lead muted">
              {projectSection.summary}
            </CutText>
          </header>
          {projects.map((project, index) => {
            const name = fitName(project.title, 9.4);
            return (
              <article
                key={project.id}
                className="reel__item"
                data-panel
                style={
                  {
                    "--index": index,
                    "--name-width": `${name.width}%`,
                    "--name-scale": name.scale,
                  } as CSSProperties
                }
              >
                <h3>{project.title}</h3>
                <div className="reel__panel">
                  <ViewTransition
                    name={`project-${project.id}`}
                    share="morph"
                    default="none"
                  >
                    <div className="reel__face">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes="(min-width: 64rem) 56vw, 100vw"
                      />
                    </div>
                  </ViewTransition>
                </div>
                <div className="reel__copy">
                  <p className="lead">{project.summary}</p>
                  <p className="muted">{project.category}</p>
                  <Link href={`/projects/${project.id}`} className="link">
                    {projectPage.open}
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                </div>
              </article>
            );
          })}
          <footer className="reel__end" data-panel>
            <Link href={projectSection.action.href} className="reel__all">
              {projectSection.action.label}
            </Link>
          </footer>
        </div>
      </div>
    </Reel>
  );
}
