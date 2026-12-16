"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  motion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useSyncExternalStore } from "react";
import { AvatarImage } from "@/components/team/member-avatar";
import { cn } from "@/lib/utils";

// Inlined from xevrion/ui-lab src/lib/use-reduced-motion.ts

// Motion's useReducedMotion reads the media query on the very first client
// render, but the server can't know it, so every component that renders
// differently under reduced motion broke hydration for those users. This
// reports false during hydration, matching the server HTML, then the real
// preference straight after, and follows it if it changes.
const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export type Person = { name: string; href: string; avatar?: string };

const SIZE = 44;
// Stacked, each avatar hides a third of the one before it.
const CLOSED_STEP = 30;
// Fanned, a 6px gap: close enough to still read as one group.
const OPEN_STEP = 50;
// A touch of bounce so the fan feels like it springs open, not slides.
const FAN = { visualDuration: 0.3, bounce: 0.15 };

// Opaque tints, since overlapping translucent ones would show each other
// through. Written out in full so Tailwind can see every class.
const TINTS = [
  "bg-[color-mix(in_oklab,var(--color-foreground)_8%,var(--color-background))]",
  "bg-[color-mix(in_oklab,var(--color-foreground)_14%,var(--color-background))]",
  "bg-[color-mix(in_oklab,var(--color-foreground)_20%,var(--color-background))]",
  "bg-[color-mix(in_oklab,var(--color-foreground)_11%,var(--color-background))]",
  "bg-[color-mix(in_oklab,var(--color-foreground)_17%,var(--color-background))]",
];

export function AvatarStack({
  people,
  label = "Members",
  className,
}: {
  people: Person[];
  label?: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const count = people.length;
  const mid = (count - 1) / 2;
  const density = Math.min(1, 4 / Math.max(count, 1));

  const step = useSpring(CLOSED_STEP * density, FAN);
  // Refs, not state: fanning is driven by one motion value, so hover and
  // focus never re-render the stack.
  const hovered = useRef(false);
  const focused = useRef(false);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  // Roving tabindex: the whole stack is one tab stop, arrows move within it.
  const [active, setActive] = useState(0);

  const update = () => {
    const target =
      (hovered.current || focused.current ? OPEN_STEP : CLOSED_STEP) * density;
    if (reduceMotion) step.jump(target);
    else step.set(target);
  };

  const move = (index: number) => {
    setActive(index);
    links.current[index]?.focus();
  };

  if (!count) return null;

  return (
    <div
      role="toolbar"
      aria-label={label}
      // Sized for the fanned stack up front, and every avatar is placed from
      // the center, so fanning grows both ways and nothing around it moves.
      style={{ width: (count - 1) * OPEN_STEP * density + SIZE, height: SIZE }}
      className={cn("relative", className)}
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        hovered.current = true;
        update();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "touch") return;
        hovered.current = false;
        update();
      }}
      onFocus={(e) => {
        // A mouse click also focuses; only keyboard focus should hold it open.
        if (!e.target.matches(":focus-visible")) return;
        focused.current = true;
        update();
      }}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget)) return;
        focused.current = false;
        update();
      }}
      onKeyDown={(e) => {
        const last = count - 1;
        const next =
          e.key === "ArrowRight"
            ? Math.min(active + 1, last)
            : e.key === "ArrowLeft"
              ? Math.max(active - 1, 0)
              : e.key === "Home"
                ? 0
                : e.key === "End"
                  ? last
                  : null;
        if (next === null) return;
        e.preventDefault();
        move(next);
      }}
    >
      {people.map((person, i) => (
        <Slot key={person.href} step={step} offset={i - mid}>
          <Link
            href={person.href}
            ref={(el) => {
              links.current[i] = el;
            }}
            tabIndex={i === active ? 0 : -1}
            aria-label={`View ${person.name}'s profile`}
            onFocus={() => setActive(i)}
            className={cn(
              "group relative flex size-full touch-manipulation items-center justify-center rounded-full text-sm font-medium text-foreground ring-2 ring-background outline-hidden select-none",
              "transition-[translate,scale] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]",
              "motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-105 motion-safe:focus-visible:-translate-y-0.5 motion-safe:focus-visible:scale-105",
              "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-foreground active:scale-[0.96]",
              TINTS[i % TINTS.length],
            )}
          >
            <AvatarImage src={person.avatar} name={person.name} size={SIZE} />
            {/* Enters in 150ms, leaves in 100ms: the exit never holds the eye. */}
            <span
              aria-hidden
              className={cn(
                "pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 origin-bottom rounded-full bg-foreground px-2.5 py-1 text-xs font-medium whitespace-nowrap text-background",
                "invisible translate-y-0.5 scale-[0.97] opacity-0 transition-[opacity,scale,translate,visibility] duration-100 ease-[cubic-bezier(0.23,1,0.32,1)]",
                "group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-hover:duration-150",
                "group-focus-visible:visible group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100 group-focus-visible:duration-150",
                "motion-reduce:translate-y-0 motion-reduce:scale-100",
              )}
            >
              {person.name}
            </span>
          </Link>
        </Slot>
      ))}
    </div>
  );
}

function Slot({
  step,
  offset,
  children,
}: {
  step: MotionValue<number>;
  offset: number;
  children: React.ReactNode;
}) {
  const x = useTransform(step, (s) => offset * s);
  return (
    <motion.div
      style={{ x, width: SIZE, marginLeft: -SIZE / 2 }}
      // Lifts whichever avatar is in use above its neighbours and their
      // tooltips.
      className="absolute top-0 left-1/2 h-full hover:z-10 focus-within:z-10"
    >
      {children}
    </motion.div>
  );
}
