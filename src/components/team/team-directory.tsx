import {
  TeamLanyardRail,
  type LanyardMember,
} from "@/components/ui/team-lanyard-rail";
import { members } from "@/constants/projects-data";

export function TeamDirectory() {
  const items = members.flatMap<LanyardMember>((member) => {
    if (member.placeholder || !member.name || !member.role) return [];

    return [
      {
        id: member.id,
        name: member.name,
        role: member.role,
        image: member.avatar?.src,
        bio: member.bio ?? undefined,
        links: [{ label: "View profile", href: `/team/${member.id}` }],
      },
    ];
  });

  return (
    <TeamLanyardRail
      className="studio-team__rail"
      aria-label="Team badges"
      items={items}
      caption="Select a badge to see the person behind it."
    />
  );
}
