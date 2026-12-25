import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Portrait } from "@/components/ui/portrait";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import { Words } from "@/components/projects/words";
import { getProjectCredits, projects } from "@/constants/projects-data";
import { projectPage } from "@/constants/projects-page-data";

// Long names take two lines so they never shrink to small type.
function titleLines(title: string) {
  const words = title.split(" ");
  if (title.length < 16) return [words];
  const middle = Math.ceil(words.length / 2);
  return [[words.slice(0, middle).join(" ")], [words.slice(middle).join(" ")]];
}

// Every page is built ahead of time. A placeholder would interrupt the page
// transition, so navigation waits for the page itself.
export const instant = false;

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
        <CutText soft now delay={0.5} className="lead">
          {project.summary}
        </CutText>
      </header>
      <div className="wrap">
        <ViewTransition
          name={`project-${project.id}`}
          share="morph"
          default="none"
        >
          <div className="case__shot">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="92vw"
              loading="eager"
            />
          </div>
        </ViewTransition>
      </div>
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
            <CutText as="h2" id="case-highlights">
              {projectPage.highlights}
            </CutText>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <CutText as="span">{highlight}</CutText>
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
          <CutText as="h2" id="case-people">
            {projectPage.facts.credits}
          </CutText>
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
      <Link href={`/projects/${next.id}`} className="case__next">
        <span className="case__frame wrap">
          <ViewTransition
            name={`project-${next.id}`}
            share="morph"
            default="none"
          >
            <span className="case__shot">
              <Image
                src={next.image.src}
                alt={next.image.alt}
                fill
                sizes="92vw"
              />
            </span>
          </ViewTransition>
        </span>
        <span className="case__label wrap">
          <span>{projectPage.next}</span>
          <CutText as="strong">{next.title}</CutText>
        </span>
      </Link>
    </PageFrame>
  );
}
