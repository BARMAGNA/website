import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MemberAvatar } from "@/components/team/member-avatar";
import { members } from "@/constants/projects-data";

export function TeamDirectory() {
  const publishedMembers = members.filter(
    ({ name, placeholder }) => name && !placeholder,
  );

  return (
    <ul className="team-directory" aria-label="Team members">
      {publishedMembers.map((member) => (
        <li key={member.id}>
          <Link href={`/team/${member.id}`} className="team-directory__link">
            <MemberAvatar member={member} size={52} />
            <span>
              <strong>{member.name}</strong>
              <span>{member.role}</span>
            </span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
