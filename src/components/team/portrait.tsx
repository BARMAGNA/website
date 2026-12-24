import Image from "next/image";
import type { Member } from "@/constants/projects-data";
import { cn } from "@/lib/utils";

/** A member's picture, or their initials when we don't have one. */
export function Portrait({
  member,
  sizes,
  className,
  eager = false,
}: {
  member: Member;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  const initials = (member.name ?? "")
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <span className={cn("portrait", className)}>
      {member.avatar ? (
        <Image
          src={member.avatar.src}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
        />
      ) : (
        <span className="portrait__initials" aria-hidden="true">
          <span>{initials}</span>
        </span>
      )}
    </span>
  );
}
