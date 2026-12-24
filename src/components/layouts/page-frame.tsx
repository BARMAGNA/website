import { ViewTransition, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The main landmark of every page, and the part that turns on navigation. */
export function PageFrame({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <main id="main-content" tabIndex={-1} className={cn("page", className)}>
        {children}
      </main>
    </ViewTransition>
  );
}
