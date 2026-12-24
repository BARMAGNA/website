import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Sketch } from "@/components/sketches/sketch";
import { Portrait } from "@/components/team/portrait";
import { FitText } from "@/components/ui/fit-text";
import { Words } from "@/components/ui/words";
import { getSketch, sketchNote } from "@/constants/project-sketches";
import { getProjectCredits, projects } from "@/constants/projects-data";
import { projectPage } from "@/constants/projects-page-data";

// Long names take two lines so they never shrink to small type.
function titleLines(title: string) {
  const words = title.split(" ");
  if (title.length < 16) return [words];
  const middle = Math.ceil(words.length / 2);
  return [[words.slice(0, middle).join(" ")], [words.slice(middle).join(" ")]];
}

export function generateStaticParams() {
  return projects.map(({ id }) => ({ project: id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[project]">): Promise<Metadata> {
  const { project: id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return {
    title: project.title,
    description: project.description,
    openGraph: {
      images: [{ url: project.image.src, alt: project.image.alt }],
    },
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[project]">) {
  const { project: id } = await params;
  const index = projects.findIndex((item) => item.id === id);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const credits = getProjectCredits(project);
  const isPrivate = project.repository?.private ?? false;
  const links = [
    { label: projectPage.live, url: project.liveUrl },
    {
      label: projectPage.repository,
      url: isPrivate ? null : project.repository?.url,
    },
    { label: projectPage.overview, url: project.overviewUrl },
  ].flatMap(({ label, url }) => (url ? [{ label, url }] : []));

  const sketch = getSketch(project.id);
  const nextSketch = getSketch(next.id);

  return (
    <PageFrame className="case">
      <header className="case__header wrap">
        <Link href="/projects" className="link">
          {projectPage.back}
        </Link>
        <FitText
          as="h1"
          lines={titleLines(project.title)}
          minimumLength={5.4}
          minimumLengthNarrow={3.4}
        />
        <p className="lead">{project.summary}</p>
      </header>
      {sketch && (
        <figure className="case__sketch">
          <ViewTransition
            name={`project-${project.id}`}
            share="morph"
            default="none"
          >
            <div>
              <Sketch id={sketch.id} />
            </div>
          </ViewTransition>
          <figcaption className="wrap muted">
            {sketch.caption} {sketch.hint} {sketchNote}
          </figcaption>
        </figure>
      )}
      <div className="case__story wrap">
        <Words className="case__description">{project.description}</Words>
        <dl>
          <div>
            <dt>{projectPage.facts.category}</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>{projectPage.facts.technologies}</dt>
            <dd>{project.technologies.join(", ")}</dd>
          </div>
          {links.length > 0 && (
            <div>
              <dt className="sr-only">{projectPage.links}</dt>
              {links.map(({ label, url }) => (
                <dd key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    {label}
                  </a>
                </dd>
              ))}
            </div>
          )}
        </dl>
      </div>
      {/* Private work only shows what its owners already allow in public. */}
      {!isPrivate && project.highlights.length > 0 && (
        <section
          className="case__highlights ground ground--ivory"
          aria-labelledby="case-highlights"
        >
          <div className="wrap">
            <h2 id="case-highlights">{projectPage.highlights}</h2>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <span className="slide">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {credits.length > 0 && (
        <section
          className="case__people wrap"
          aria-labelledby="case-people"
          data-single={credits.length === 1 || undefined}
        >
          <h2 id="case-people">{projectPage.facts.credits}</h2>
          <ul>
            {credits.map(({ member, name, role }) => (
              <li key={member.id}>
                <Link href={`/team/${member.id}`}>
                  <Portrait
                    member={member}
                    sizes="(min-width: 64rem) 20vw, 45vw"
                  />
                  <strong>{name}</strong>
                  <span className="muted">{role}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <figure className="case__banner wrap">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1600}
          height={900}
          sizes="(min-width: 64rem) 66vw, 92vw"
        />
        <figcaption className="muted">{projectPage.banner}</figcaption>
      </figure>
      <Link href={`/projects/${next.id}`} className="case__next">
        {nextSketch && (
          <ViewTransition
            name={`project-${next.id}`}
            share="morph"
            default="none"
          >
            <div>
              <Sketch id={nextSketch.id} still />
            </div>
          </ViewTransition>
        )}
        <span className="wrap">
          <span>{projectPage.next}</span>
          <strong>{next.title}</strong>
        </span>
      </Link>
    </PageFrame>
  );
}
