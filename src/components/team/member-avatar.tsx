import Image from "next/image";
import type { Member } from "@/constants/projects-data";

export function MemberAvatar({
  member,
  size = 32,
}: {
  member: Member;
  size?: number;
}) {
  return member.avatar ? (
    <Image
      src={member.avatar.src}
      alt=""
      width={size}
      height={size}
      className="member-avatar"
    />
  ) : (
    <span
      aria-hidden="true"
      className="member-avatar member-avatar--initials"
      style={{ width: size, height: size }}
    >
      {member.name
        ?.split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")}
    </span>
  );
}
