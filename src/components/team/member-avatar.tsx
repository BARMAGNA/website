"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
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
  return (
    <AvatarImage
      src={member.avatar?.src}
      name={member.name ?? ""}
      size={size}
      className={className}
      alt={alt}
    />
  );
}

export function AvatarImage({
  src,
  name,
  size,
  className,
  alt = "",
}: {
  src?: string;
  name: string;
  size: number;
  className?: string;
  alt?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string>();
  return src && failedSrc !== src ? (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={cn("member-avatar", className)}
      draggable={false}
      onError={() => setFailedSrc(src)}
    />
  ) : (
    <span
      aria-hidden="true"
      className={cn("member-avatar member-avatar--initials", className)}
      style={{ "--member-avatar-size": `${size}px` } as CSSProperties}
    >
      {name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase()}
    </span>
  );
}
