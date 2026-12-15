import Image from "next/image";
import type { CSSProperties } from "react";
import type { Member } from "@/constants/projects-data";
import { cn } from "@/lib/utils";

export function MemberAvatar({
  member,
  size = 32,
  className,
  alt = "",
}: {
  member: Member;
  size?: number;
  className?: string;
  alt?: string;
}) {
  return member.avatar ? (
    <Image
      src={member.avatar.src}
      alt={alt}
      width={size}
      height={size}
      className={cn("member-avatar", className)}
    />
  ) : (
    <span
      aria-hidden="true"
      className={cn("member-avatar member-avatar--initials", className)}
      style={{ "--member-avatar-size": `${size}px` } as CSSProperties}
    >
      {member.name
        ?.split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")}
    </span>
  );
}
