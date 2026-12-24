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
  location: string | null;
  bio: string | null;
  avatar: ImageAsset | null;
  skills: readonly string[];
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

export function getPublicMember(id: string) {
  return members.find((member) => member.id === id && !member.placeholder);
}

export function getProjectCredits(project: Project) {
  return project.members.flatMap(({ memberId, role }) => {
    const member = getPublicMember(memberId);
    return member?.name ? [{ member, role, name: member.name }] : [];
  });
}
