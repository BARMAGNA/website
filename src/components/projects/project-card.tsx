import { ArrowUpRight, ExternalLink, PanelsTopLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProjectCardSurface } from "@/components/projects/project-card-surface";
import { MemberAvatar } from "@/components/team/member-avatar";
import { CardContent } from "@/components/ui/card";
import { AvatarStack } from "@/components/ui/xevrion-avatar-stack";
import { getPublicMember, type Project } from "@/constants/projects-data";
import { technologyGroups } from "@/constants/layout-data";

const technologyIcons = new Map([
  ...technologyGroups.flatMap(({ logos }) =>
    logos.map(({ name, icon }) => [name, icon] as const),
  ),
  ["Laravel", "laravel"],
  ["PHP", "php"],
]);

const technologyShortNames: Readonly<Record<string, string>> = {
  Vite: "V",
  "TanStack Query": "TQ",
  "Better Auth": "BA",
  Recharts: "RC",
  "REST APIs": "API",
  Leaflet: "LF",
  MySQL: "SQL",
  Blade: "BL",
  Livewire: "LW",
};

export function ProjectCard({ project }: { project: Project }) {
  const credits = project.members.flatMap(({ memberId, role }) => {
    const member = getPublicMember(memberId);
    return member?.name ? [{ member, role, name: member.name }] : [];
  });
  const repositoryUrl =
    project.repository && !project.repository.private
      ? project.repository.url
      : null;
  const overviewHost = project.overviewUrl
    ? URL.parse(project.overviewUrl)?.hostname
    : undefined;
  const githubOverview =
    overviewHost === "github.com" || overviewHost === "www.github.com";
  const githubIcon = (
    <Image src="/tech/github.svg" width={18} height={18} alt="" />
  );

  return (
    <ProjectCardSurface id={project.id}>
      <div className="project-card__visual">
        <div className="project-card__frame">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1440px) 760px, (min-width: 1024px) 56vw, 92vw"
            className="project-card__image"
          />
        </div>
      </div>
      <CardContent className="project-card__body">
        <header className="project-card__heading">
          <p className="project-card__category">{project.category}</p>
          <h3 id={`${project.id}-title`}>{project.title}</h3>
          <p className="project-card__summary">{project.summary}</p>
        </header>
        <p className="project-card__description">{project.description}</p>
        <ul className="project-card__technologies" aria-label="Technologies">
          {project.technologies.map((name) => {
            const icon = technologyIcons.get(name);
            return (
              <li key={name} title={name}>
                <span className="sr-only">{name}</span>
                {icon ? (
                  <Image
                    src={`/tech/${icon}.svg`}
                    alt=""
                    width={17}
                    height={17}
                  />
                ) : (
                  <span aria-hidden="true">
                    {technologyShortNames[name] ?? name.slice(0, 3)}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        {(credits.length > 0 ||
          repositoryUrl ||
          project.overviewUrl ||
          project.liveUrl) && (
          <div className="project-card__footer">
            {credits.length > 1 ? (
              <AvatarStack
                label="Contributors"
                people={credits.map(({ member, name }) => ({
                  name,
                  href: `/team/${member.id}`,
                  avatar: member.avatar?.src,
                }))}
              />
            ) : (
              credits.length === 1 && (
                <ul
                  className="project-card__contributors"
                  aria-label="Contributors"
                >
                  {credits.map(({ member, role, name }) => (
                    <li key={member.id}>
                      <Link
                        href={`/team/${member.id}`}
                        className="project-card__contributor"
                        aria-label={`View ${name}'s profile`}
                        title={role}
                      >
                        <MemberAvatar member={member} />
                        <span>{name}</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )
            )}
            <div className="project-card__actions">
              {repositoryUrl && (
                <a
                  href={repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} repository`}
                  title="GitHub repository"
                >
                  {githubIcon}
                </a>
              )}
              {project.overviewUrl && (
                <a
                  href={project.overviewUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={
                    githubOverview
                      ? `${project.title} organization on GitHub`
                      : `${project.title} project overview`
                  }
                  title={
                    githubOverview ? "GitHub organization" : "Project overview"
                  }
                >
                  {githubOverview ? (
                    githubIcon
                  ) : (
                    <PanelsTopLeft size={18} aria-hidden="true" />
                  )}
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  title="Live demo"
                >
                  <ExternalLink size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </ProjectCardSurface>
  );
}
