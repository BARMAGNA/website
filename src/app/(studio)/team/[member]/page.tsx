import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Sketch } from "@/components/sketches/sketch";
import { Portrait } from "@/components/team/portrait";
import { FitText } from "@/components/ui/fit-text";
import { teamSection } from "@/constants/layout-data";
import { getSketch } from "@/constants/project-sketches";
import {
  getPublicMember,
  projects,
  publicMembers,
} from "@/constants/projects-data";

export function generateStaticParams() {
  return publicMembers.map(({ id }) => ({ member: id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/team/[member]">): Promise<Metadata> {
  const member = getPublicMember((await params).member);
  if (!member?.name) notFound();
  return {
    title: member.name,
    description: member.bio ?? undefined,
  };
}

export default async function TeamMemberPage({
  params,
}: PageProps<"/team/[member]">) {
  const member = getPublicMember((await params).member);
  if (!member?.name) notFound();
  const contributions = projects.flatMap((project) => {
    const credit = project.members.find(
      ({ memberId }) => memberId === member.id,
    );
    return credit ? [{ project, role: credit.role }] : [];
  });

  const { profile } = teamSection;

  return (
    <PageFrame className="member">
      <div className="member__top">
        <ViewTransition
          name={`member-${member.id}`}
          share="morph"
          default="none"
        >
          <Portrait
            member={member}
            sizes="(min-width: 64rem) 42vw, 100vw"
            eager
          />
        </ViewTransition>
        <header>
          <Link href="/team" className="link">
            {profile.back}
          </Link>
          <div>
            <FitText
              as="h1"
              lines={member.name.split(" ").map((part) => [part])}
            />
            <p className="lead">
              {[member.role, member.location].filter(Boolean).join(", ")}
            </p>
            {member.bio && <p className="member__bio muted">{member.bio}</p>}
            {member.socials.length > 0 && (
              <ul className="member__links">
                {member.socials.map(({ label, url }) => (
                  <li key={url}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </header>
      </div>
      {member.skills.length > 0 && (
        <section className="member__skills wrap" aria-labelledby="skills">
          <h2 id="skills">{profile.skills}</h2>
          <p>{member.skills.join(", ")}</p>
        </section>
      )}
      {contributions.length > 0 && (
        <section
          className="member__projects ground ground--ivory"
          aria-labelledby="member-projects"
        >
          <div className="wrap">
            <h2 id="member-projects">{profile.projects}</h2>
            <ul>
              {contributions.map(({ project, role }) => {
                const sketch = getSketch(project.id);
                return (
                  <li key={project.id}>
                    <Link href={`/projects/${project.id}`}>
                      <strong>{project.title}</strong>
                      <span className="muted">{role}</span>
                    </Link>
                    {sketch && <Sketch id={sketch.id} still />}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </PageFrame>
  );
}
