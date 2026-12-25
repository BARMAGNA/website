import type { CSSProperties } from "react";

/** A paragraph whose words light up one after another as it is scrolled. */
export function Words({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const words = children.split(" ");
  return (
    <p className={className ? `words ${className}` : "words"}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          style={{ "--at": (index / words.length).toFixed(3) } as CSSProperties}
        >
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
