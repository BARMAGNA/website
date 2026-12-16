import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layouts/navbar";
import FadeContent from "@/components/ui/fade-content";
import ProfileCard from "@/components/ui/profile-card";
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
  const contributions = projects.flatMap((project) => {
    const credit = project.members.find(
      ({ memberId }) => memberId === member.id,
    );
    return credit ? [{ project, role: credit.role }] : [];
  });

  return (
    <div className="studio-home min-h-svh">
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="studio-container studio-page team-profile"
      >
        <FadeContent trigger="mount">
          <Link href="/team" className="team-profile__back">
            <ArrowLeft size={16} aria-hidden="true" /> Back to the team
          </Link>
        </FadeContent>
        <header className="team-profile__intro" aria-labelledby="member-name">
          <FadeContent
            trigger="mount"
            className="team-profile__card"
            delay={0.08}
            blur={false}
          >
            <ProfileCard
              name={member.name}
              title={member.role ?? ""}
              avatarUrl={member.avatar?.src}
              showUserInfo={false}
              backdropColor="#192722"
              tiltStrength={7}
              parallax={5}
              radius={20}
              glare={0.3}
            />
          </FadeContent>
          <FadeContent
            trigger="mount"
            className="team-profile__identity"
            stagger={0.09}
            delay={0.18}
          >
            {member.role && (
              <p className="project-card__category">{member.role}</p>
            )}
            <h1 id="member-name">{member.name}</h1>
            {member.location && (
              <p className="team-profile__location">
                <MapPin size={15} aria-hidden="true" />
                {member.location}
              </p>
            )}
            {member.bio && <p className="team-profile__bio">{member.bio}</p>}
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
          </FadeContent>
        </header>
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
              {contributions.map(({ project, role }) => (
                <li key={project.id}>
                  <Link href={`/projects#${project.id}`}>
                    <div className="team-profile__project-image">
                      <Image
                        src={project.image.src}
                        alt={project.image.alt}
                        fill
                        sizes="(max-width: 640px) 90vw, 40vw"
                      />
                    </div>
                    <div className="team-profile__project-copy">
                      <div>
                        <h3>{project.title}</h3>
                        <p>{role}</p>
                      </div>
                      <ArrowUpRight size={17} aria-hidden="true" />
                    </div>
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
