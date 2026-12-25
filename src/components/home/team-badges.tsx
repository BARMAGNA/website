import { Button } from "@/components/ui/button";
import { FitText } from "@/components/ui/fit-text";
import {
  TeamLanyardRail,
  type LanyardMember,
} from "@/components/home/team-lanyard-rail";
import { teamSection } from "@/constants/layout-data";
import { teamInRow } from "@/constants/projects-data";

// Long enough for the ribbons to cross the title before a badge starts.
const drops = [118, 132, 112, 125, 134, 116];

const items = teamInRow.map<LanyardMember>((member, index) => ({
  id: member.id,
  name: member.name,
  role: member.role ?? "",
  image: member.avatar?.src,
  bio: member.bio ?? undefined,
  links: [{ label: teamSection.viewProfile, href: `/team/${member.id}` }],
  lead: member.lead ? teamSection.lead : undefined,
  // The leader's badge is scaled up from the rail, ribbon included.
  drop: member.lead ? 92 : drops[index % drops.length],
}));

/** The team as badges hanging from a rail, in front of the title. */
export function TeamBadges() {
  return (
    <section className="cover badges" aria-labelledby="team-title">
      <div className="badges__title">
        <FitText as="h2" id="team-title" lines={teamSection.heading} />
      </div>
      <TeamLanyardRail
        aria-label={teamSection.badges}
        items={items}
        caption={teamSection.caption}
        action={
          <Button href={teamSection.action.href}>
            {teamSection.action.label}
          </Button>
        }
      />
    </section>
  );
}
