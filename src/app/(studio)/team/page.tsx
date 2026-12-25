import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { PageFrame } from "@/components/layouts/page-frame";
import { Portrait } from "@/components/team/portrait";
import { CutText } from "@/components/ui/cut-text";
import { teamSection } from "@/constants/layout-data";
import {
  getProjectCredits,
  projects,
  teamInRow,
} from "@/constants/projects-data";

export const metadata: Metadata = {
  title: teamSection.title,
  description: teamSection.summary,
};

const leadAt = teamInRow.findIndex(({ lead }) => lead);

export default function TeamPage() {
  return (
    <PageFrame className="team">
      <header className="team__header wrap">
        <CutText as="h1" now>
          {teamSection.title}
        </CutText>
        <CutText soft now delay={0.4} className="lead muted">
          {teamSection.summary}
        </CutText>
      </header>
      <ul className="screen">
        {teamInRow.map((member, index) => (
          <li
            key={member.id}
            data-lead={member.lead ? "" : undefined}
            // The screen folds both ways from its flat middle panel.
            data-fold={(index > leadAt ? index - 1 : index) % 2 ? "out" : "in"}
          >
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
                {member.lead && (
                  <span className="rank">{teamSection.lead}</span>
                )}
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
          <CutText as="h2" id="credits">
            {teamSection.credits}
          </CutText>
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
