import memberSeed from "./members.json";
import projectSeed from "./projects.json";

export type ImageAsset = { src: string; alt: string };

export type Project = {
  id: string;
  title: string;
  category: string;
  categoryId: string;
  summary: string;
  description: string;
  highlights: readonly string[];
  technologies: readonly string[];
  image: ImageAsset;
  repository: { url: string; private: boolean } | null;
  overviewUrl: string | null;
  liveUrl: string | null;
  sortOrder: number;
  members: readonly { memberId: string; role: string }[];
};

export type Member = {
  id: string;
  name: string | null;
  role: string | null;
  /** The team leader stands out wherever the team is shown. */
  lead?: boolean;
  location: string | null;
  bio: string | null;
  avatar: ImageAsset | null;
  /** The few that sum the person up, shown beside their card. */
  skills: readonly string[];
  /** Everything they can do, in groups. Each group is a sheet on their page. */
  expertise?: readonly {
    title: string;
    summary: string;
    skills: readonly string[];
  }[];
  socials: readonly { label: string; url: string }[];
  placeholder: boolean;
};

export const projects: readonly Project[] = projectSeed.toSorted(
  (left, right) =>
    left.sortOrder - right.sortOrder || left.id.localeCompare(right.id),
);
export const members: readonly Member[] = memberSeed;
export const publicMembers = members.filter(
  (member): member is Member & { name: string } =>
    Boolean(member.name) && !member.placeholder,
);

/** The team as it is shown in a row, with its leader in the middle. */
export const teamInRow = (() => {
  const others = publicMembers.filter(({ lead }) => !lead);
  return others.toSpliced(
    Math.floor(others.length / 2),
    0,
    ...publicMembers.filter(({ lead }) => lead),
  );
})();

export function getPublicMember(id: string) {
  return members.find((member) => member.id === id && !member.placeholder);
}

export function getProjectCredits(project: Project) {
  return project.members.flatMap(({ memberId, role }) => {
    const member = getPublicMember(memberId);
    return member?.name ? [{ member, role, name: member.name }] : [];
  });
}
