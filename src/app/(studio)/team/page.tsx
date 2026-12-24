import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Portrait } from "@/components/team/portrait";
import { teamSection } from "@/constants/layout-data";
import {
  getProjectCredits,
  projects,
  publicMembers,
} from "@/constants/projects-data";

export const metadata: Metadata = {
  title: teamSection.title,
  description: teamSection.summary,
};

export default function TeamPage() {
  return (
    <PageFrame className="team">
      <header className="team__header wrap">
        <h1>{teamSection.title}</h1>
        <p className="lead muted">{teamSection.summary}</p>
      </header>
      <ul className="screen">
        {publicMembers.map((member) => (
          <li key={member.id}>
            <Link href={`/team/${member.id}`}>
              <ViewTransition
                name={`member-${member.id}`}
                share="morph"
                default="none"
              >
                <Portrait
                  member={member}
                  sizes="(min-width: 64rem) 34vw, 75vw"
                  eager
                />
              </ViewTransition>
              <span className="screen__name">
                <strong>{member.name}</strong>
                <span>{member.role}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <section
        className="credits ground ground--ivory"
        aria-labelledby="credits"
      >
        <div className="wrap">
          <h2 id="credits">{teamSection.credits}</h2>
          <ul>
            {projects.map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.id}`}>{project.title}</Link>
                <span>
                  {getProjectCredits(project).map(({ member, name }) => (
                    <Link key={member.id} href={`/team/${member.id}`}>
                      <Portrait member={member} sizes="64px" />
                      {name}
                    </Link>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PageFrame>
  );
}
