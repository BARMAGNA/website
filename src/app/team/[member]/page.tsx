import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type CSSProperties, ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Portrait } from "@/components/ui/portrait";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import ProfileCard from "@/components/team/profile-card";
import { teamSection } from "@/constants/layout-data";
import {
  getPublicMember,
  projects,
  publicMembers,
} from "@/constants/projects-data";
import { getTechnologyIcon } from "@/constants/technology-data";

// Every page is built ahead of time. A placeholder would interrupt the page
// transition, so navigation waits for the page itself.
export const instant = false;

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

function Skill({ name, index }: { name: string; index: number }) {
  const icon = getTechnologyIcon(name);
  return (
    <li className="skill" style={{ "--i": index } as CSSProperties}>
      {icon && (
        <Image
          src={`/tech/${icon}.svg`}
          alt=""
          width={20}
          height={20}
          unoptimized
        />
      )}
      {name}
    </li>
  );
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
  const fields = [
    ...new Set(contributions.map((item) => item.project.category)),
  ];
  const facts = [
    { label: profile.location, value: member.location },
    { label: profile.projectCount, value: contributions.length || null },
    { label: profile.fields, value: fields.join(", ") },
  ].filter(({ value }) => value);

  return (
    <PageFrame className="member">
      <div className="member__top wrap">
        <ViewTransition
          name={`member-${member.id}`}
          share="morph"
          default="none"
        >
          <div
            className="member__card"
            data-lead={member.lead ? "" : undefined}
          >
            <ProfileCard
              name={member.name}
              title={
                member.lead
                  ? `${teamSection.lead}, ${member.role?.toLowerCase()}`
                  : (member.role ?? "")
              }
              avatarUrl={member.avatar?.src}
              backdropColor={member.lead ? "#6b4617" : "#192722"}
              tiltStrength={9}
              parallax={6}
              radius={20}
              glare={0.35}
            />
          </div>
        </ViewTransition>
        <header>
          <Link href="/team" className="link">
            {profile.back}
          </Link>
          <FitText as="h1" lines={[member.name.split(" ")]} />
          {member.lead && (
            <span className="rank follow">{teamSection.lead}</span>
          )}
          {member.role && (
            <CutText soft now delay={0.45} className="lead">
              {member.role}
            </CutText>
          )}
          {member.bio && (
            <p className="member__bio muted follow">{member.bio}</p>
          )}
          {facts.length > 0 && (
            <dl className="member__facts follow">
              {facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          {member.skills.length > 0 && (
            <section className="member__skills" aria-labelledby="skills">
              <h2 id="skills">{profile.skills}</h2>
              <ul>
                {member.skills.map((skill, index) => (
                  <Skill key={skill} name={skill} index={index} />
                ))}
              </ul>
            </section>
          )}
          {member.socials.length > 0 && (
            <ul className="member__links follow">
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
        </header>
      </div>
      {!!member.expertise?.length && (
        <section className="sheets" aria-labelledby="expertise">
          <CutText as="h2" id="expertise" className="wrap">
            {profile.expertise}
          </CutText>
          <ol>
            {member.expertise.map(({ title, summary, skills }, index) => (
              <li key={title} style={{ "--index": index } as CSSProperties}>
                <div className="wrap" data-reveal="">
                  <h3>{title}</h3>
                  <p>{summary}</p>
                  <ul>
                    {skills.map((skill, order) => (
                      <Skill key={skill} name={skill} index={order} />
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
      {contributions.length > 0 && (
        <section
          className="member__projects ground ground--ivory"
          aria-labelledby="member-projects"
        >
          <div className="wrap">
            <CutText as="h2" id="member-projects">
              {profile.projects}
            </CutText>
            <ul>
              {contributions.map(({ project, role }) => (
                <li key={project.id}>
                  <Link href={`/projects/${project.id}`}>
                    <ViewTransition
                      name={`project-${project.id}`}
                      share="morph"
                      default="none"
                    >
                      <span className="member__shot">
                        <Image
                          src={project.image.src}
                          alt={project.image.alt}
                          fill
                          sizes="(min-width: 64rem) 60vw, 92vw"
                        />
                      </span>
                    </ViewTransition>
                    <CutText as="strong">{project.title}</CutText>
                    <span className="member__role">{role}</span>
                    <span className="muted">{project.summary}</span>
                    <small className="muted">
                      {project.technologies.join(", ")}
                    </small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <nav className="member__others wrap" aria-labelledby="others">
        <CutText as="h2" id="others">
          {profile.others}
        </CutText>
        <ul>
          {publicMembers
            .filter(({ id }) => id !== member.id)
            .map((other) => (
              <li key={other.id}>
                <Link href={`/team/${other.id}`}>
                  <ViewTransition
                    name={`member-${other.id}`}
                    share="morph"
                    default="none"
                  >
                    <Portrait
                      member={other}
                      sizes="(min-width: 64rem) 18vw, 45vw"
                    />
                  </ViewTransition>
                  <strong>{other.name}</strong>
                  {other.lead && (
                    <span className="rank">{teamSection.lead}</span>
                  )}
                  <span className="muted">{other.role}</span>
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </PageFrame>
  );
}
