import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Text that arrives word by word. Headings are cut: each word rises from its
 * own line. `soft` is for sentences, whose words come into focus. It starts
 * when it comes into view, or with the page when `now` is set.
 */
export function CutText({
  as: Tag = "p",
  children,
  soft = false,
  now = false,
  delay = 0,
  className,
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "strong";
  children: string;
  soft?: boolean;
  now?: boolean;
  /** Seconds to wait, for text that follows another. */
  delay?: number;
  className?: string;
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn("cut", soft && "cut--soft", className)}
      data-reveal={now ? "now" : ""}
      style={{ "--delay": `${delay}s` } as CSSProperties}
    >
      {children.split(" ").map((word, index) => (
        <span key={index}>
          <span className="cut__part" style={{ "--i": index } as CSSProperties}>
            {word}
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}
