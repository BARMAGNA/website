import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layouts/navbar";
import FadeContent from "@/components/ui/fade-content";
import { getPublicMember, members, projects } from "@/constants/projects-data";

export function generateStaticParams() {
  return members
    .filter(({ name, placeholder }) => name && !placeholder)
    .map(({ id }) => ({ member: id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/team/[member]">): Promise<Metadata> {
  const member = getPublicMember((await params).member);
  if (!member?.name) notFound();
  return {
    title: `${member.name} | BARMAGNA`,
    description: member.bio ?? undefined,
  };
}

export default async function TeamMemberPage({
  params,
}: PageProps<"/team/[member]">) {
  const member = getPublicMember((await params).member);
  if (!member?.name) notFound();
  const contributions = projects.filter(({ members }) =>
    members.some(({ memberId }) => memberId === member.id),
  );

  return (
    <div className="studio-home min-h-svh">
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="studio-container studio-page team-profile"
      >
        <Link href="/team" className="team-profile__back">
          <ArrowLeft size={16} aria-hidden="true" /> Back to the team
        </Link>
        <FadeContent className="team-profile__intro">
          {member.avatar && (
            <Image
              src={member.avatar.src}
              alt={member.avatar.alt}
              width={280}
              height={280}
              className="member-avatar team-profile__portrait"
            />
          )}
          <div>
            <p className="project-card__category">{member.role}</p>
            <h1>{member.name}</h1>
            {member.location && (
              <p className="team-profile__location">
                <MapPin size={15} aria-hidden="true" />
                {member.location}
              </p>
            )}
            {member.bio && <p>{member.bio}</p>}
            {member.socials.length > 0 && (
              <ul className="team-profile__links" aria-label="Social profiles">
                {member.socials.map(({ label, url }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noreferrer">
                      {label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </FadeContent>
        {member.skills.length > 0 && (
          <FadeContent
            as="section"
            className="team-profile__section"
            aria-labelledby="member-skills"
          >
            <h2 id="member-skills">Skills</h2>
            <ul className="team-profile__skills">
              {member.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </FadeContent>
        )}
        {contributions.length > 0 && (
          <FadeContent
            as="section"
            className="team-profile__section"
            aria-labelledby="member-projects"
          >
            <h2 id="member-projects">Project contributions</h2>
            <ul className="team-profile__projects">
              {contributions.map((project) => (
                <li key={project.id}>
                  <Link href={`/projects#${project.id}`}>
                    <span>{project.title}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </FadeContent>
        )}
      </main>
    </div>
  );
}
