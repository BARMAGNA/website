"use client";

// A portfolio index built as a wheel you turn.
//
// At rest the work sits in a ring around a title, each card tangent to the
// circle. The first notch of scroll blows the ring open into a vertical drum:
// the card at the front lies flat and full size, the ones above and below
// rotate away into hard perspective and run off the top and bottom of the
// frame. Keep turning and the drum carries the next piece round to the front.
//
// The whole thing is one number - `turn` - read by a single rAF pass that writes
// transforms straight to the DOM. 0 is the ring, 1 is the drum with item 0 at
// the front, and every whole number after that is one more item turned past.
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";

export interface WorksWheelItem {
  /** Project name. Shown beside the front card and in the index. */
  title: string;
  /** Cover art. Any src an <img> takes. */
  image: string;
  /** Where the card links to. Omit for a wheel that only browses. */
  href?: string;
}

export interface WorksWheelProps extends Omit<
  React.ComponentPropsWithoutRef<"section">,
  "children"
> {
  items: WorksWheelItem[];
  /** Sits in the middle of the ring. @default undefined */
  label?: string;
  /** Label on the card's hover affordance. Omit to drop it. @default undefined */
  action?: string;
}

/* Geometry. The card is measured against the stage; everything else is measured
   against the card, so a narrow stage - where the card is capped by width, not
   height - scales the whole wheel down with it instead of leaving a small card
   swinging on a huge drum. The three that matter are tuned together: STEP
   against DRUM sets how hard the neighbours rotate away, and DRUM against LENS
   decides whether they land inside the frame or run off it. */
const CARD_RATIO = 1.45; // card width / height
const STEP = 40; // degrees between cards on the drum
const DRUM = 2.22; // drum radius, in card heights - and everything below likewise
const LENS = 2.7; // perspective distance
const RING_R = 1.14; // ring radius
/* The drum alone hangs the work on a plumb line. It isn't one: the strip curves
   away round an arc whose centre sits off to the LEFT, so the piece at the front
   is at the arc's near point - dead centre - and its neighbours have already
   swung back left as well as up and down. BOW is that arc's radius; nothing else
   makes the difference between a stack of cards and a wheel seen side on. */
const BOW = 1.82;
const TITLE = 0.124; // ring label and front-card title

/** How much of a wheel-notch or a dragged pixel counts as one item. */
const WHEEL_UNITS = 480;
const DRAG_UNITS = 420;
/** Quiet time after the last wheel event before the wheel settles on an item. */
const SETTLE = 120;
const EASING_MS = 92;
const MAX_TURNS_PER_SECOND = 7;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(hi, Math.max(lo, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smoothstep = (start: number, end: number, value: number) => {
  const t = clamp((value - start) / (end - start), 0, 1);
  return t * t * (3 - 2 * t);
};

type Stage = { w: number; h: number };

const rad = (deg: number) => (deg * Math.PI) / 180;

/** How far left the arc has carried something that has turned `drumDeg` off the
    front. Zero at the front, so the piece being read stays centred. */
const bowAt = (drumDeg: number, bow: number) =>
  -bow * (1 - Math.cos(rad(drumDeg)));

/** Both states in one chain: the ring terms fall away as `m` reaches the drum,
    and the drum terms are still zero while the ring is up. The bow is applied
    first, in the wheel's own plane, so it slides the card sideways rather than
    turning with it - and perspective still shrinks it with distance. */
function place(
  ringDeg: number,
  drumDeg: number,
  ringR: number,
  drumR: number,
  bow: number,
  m: number,
) {
  return (
    `translateX(${m * bowAt(drumDeg, bow)}px)` +
    ` rotateZ(${(1 - m) * ringDeg}deg) translateY(${-(1 - m) * ringR}px)` +
    ` rotateX(${m * drumDeg}deg) translateZ(${m * drumR}px)`
  );
}

export function WorksWheel({
  items,
  label = "Works '26",
  action = "View",
  className,
  ...props
}: WorksWheelProps) {
  const stageRef = React.useRef<HTMLDivElement>(null);
  const wheelRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<(HTMLElement | null)[]>([]);
  const labelRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);
  const activeIndex = React.useRef(0);
  const wheelId = React.useId();

  // The wheel's position, and where it is heading. Only `active` is state -
  // everything else is written to the DOM, so turning the wheel is not a render.
  const turn = React.useRef(0);
  const target = React.useRef(0);
  const requestDraw = React.useRef<(() => void) | null>(null);
  const wheelGesture = React.useRef<{ start: number; timeout: number } | null>(
    null,
  );
  const drag = React.useRef<{ id: number; position: number; moved: boolean }>(
    null,
  );
  const [active, setActive] = React.useState(0);
  const [stage, setStage] = React.useState<Stage>({ w: 0, h: 0 });

  const count = items.length;
  const last = Math.max(count - 1, 0);

  // Read after mount, not during render: the server has no matchMedia, and
  // branching on it inline is a hydration mismatch. Reduced motion drops the
  // easing, so the wheel lands where it is put instead of gliding there.
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setReduced(query.matches);
    read();
    query.addEventListener("change", read);
    return () => query.removeEventListener("change", read);
  }, []);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const read = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const metrics = React.useMemo(() => {
    const { w, h } = stage;
    const compact = w < 1024;
    const cardW = Math.min(h * 0.56, w * (compact ? 0.66 : 0.36), 740);
    const cardH = cardW / CARD_RATIO;
    const drumR = cardH * DRUM;
    const ringR = Math.min(cardH * RING_R, w * 0.32, h * 0.29);
    // Shrink the ring's cards until the circle reads as a closed loop rather
    // than beads on a wire, however many pieces the wheel is given.
    const ringScale = count
      ? clamp((((2 * Math.PI * ringR) / count) * 0.82) / (cardW || 1), 0.16, 1)
      : 1;
    return {
      cardW,
      cardH,
      ringR,
      ringScale,
      drumR,
      bow: cardH * BOW,
      depth: cardH * LENS,
      title: cardH * TITLE,
    };
  }, [stage, count]);

  // Ease toward the target and stop drawing once the wheel settles.
  React.useEffect(() => {
    if (!stage.h) return;
    let frame = 0;
    let previousTime = 0;
    const { ringR, ringScale, drumR, bow } = metrics;

    const draw = (time: number) => {
      frame = 0;
      const elapsed = previousTime ? clamp(time - previousTime, 1, 32) : 16;
      previousTime = time;
      const gap = target.current - turn.current;
      if (reduced || Math.abs(gap) < 0.001) {
        turn.current = target.current;
      } else {
        const maxStep = (elapsed * MAX_TURNS_PER_SECOND) / 1000;
        const step = gap * (1 - Math.exp(-elapsed / EASING_MS));
        turn.current += clamp(step, -maxStep, maxStep);
      }

      const t = turn.current;
      const m = smoothstep(0, 1, t);
      const pos = Math.max(0, t - 1);

      // The drum is pulled back so its front face lands on the picture plane.
      // That set-back has to arrive with the drum, or the ring would sit at the
      // far side of the perspective and render at half its size.
      if (wheelRef.current) {
        wheelRef.current.style.transform = `translateZ(${-m * drumR}px)`;
        wheelRef.current.style.setProperty("--wheel-open", String(m));
      }

      for (let i = 0; i < count; i++) {
        const d = i - pos;
        const drumDeg = d * STEP;
        const card = cardRefs.current[i];
        if (card) {
          const opacity =
            1 - smoothstep(0.13, 0.75, m) * smoothstep(1.15, 2.1, Math.abs(d));
          card.style.opacity = String(opacity);
          card.style.pointerEvents =
            opacity > 0.4 && (m < 0.1 || Math.abs(d) < 0.65) ? "" : "none";
          if (!opacity) continue;
          card.style.transform = place(
            d * (360 / count),
            drumDeg,
            ringR,
            drumR,
            bow,
            m,
          );
          card.style.zIndex = String(Math.round(100 - Math.abs(d) * 2));
        }
        const face = card?.firstElementChild as HTMLElement | null;
        if (face) face.style.transform = `scale(${lerp(ringScale, 1, m)})`;
      }

      if (labelRef.current) labelRef.current.style.opacity = String(1 - m);
      if (titleRef.current) titleRef.current.style.opacity = String(m);
      const near = clamp(Math.round(pos), 0, last);
      if (activeIndex.current !== near) {
        activeIndex.current = near;
        setActive(near);
      }
      if (turn.current !== target.current) scheduleDraw();
      else previousTime = 0;
    };

    const scheduleDraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    requestDraw.current = scheduleDraw;
    scheduleDraw();
    return () => {
      cancelAnimationFrame(frame);
      requestDraw.current = null;
    };
  }, [metrics, stage.h, count, last, reduced]);

  const to = React.useCallback(
    (next: number) => {
      target.current = clamp(next, 0, last + 1);
      requestDraw.current?.();
    },
    [last],
  );

  // Native listener, because the wheel has to be cancellable - and it only
  // cancels while it still has somewhere to go, so the page scrolls on at
  // either end instead of trapping the reader.
  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      const { deltaMode, deltaX, deltaY } = event;
      if (
        !count ||
        !event.cancelable ||
        event.ctrlKey ||
        Math.abs(deltaX) > Math.abs(deltaY) ||
        !deltaY
      )
        return;
      const bounds = el.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      if (Math.abs(center - window.innerHeight / 2) > window.innerHeight * 0.3)
        return;
      const current = target.current;
      if ((deltaY < 0 && current === 0) || (deltaY > 0 && current === last + 1))
        return;

      event.preventDefault();
      // Lenis should handle only the wheel events this stage releases.
      event.stopPropagation();
      const units =
        deltaMode === 1 ? 16 : deltaMode === 2 ? el.clientHeight : 1;
      to(current + (deltaY * units) / WHEEL_UNITS);

      // Even a single mouse notch advances a card. Trackpad gestures can travel further.
      const start = wheelGesture.current?.start ?? Math.round(current);
      window.clearTimeout(wheelGesture.current?.timeout);
      const timeout = window.setTimeout(() => {
        const rounded = Math.round(target.current);
        to(
          rounded === start
            ? start + Math.sign(target.current - start)
            : rounded,
        );
        wheelGesture.current = null;
      }, SETTLE);
      wheelGesture.current = { start, timeout };
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(wheelGesture.current?.timeout);
      wheelGesture.current = null;
    };
  }, [count, to, last]);

  return (
    <section
      aria-label={label}
      className={cn(
        "bg-background text-foreground relative h-full min-h-[24rem] w-full overflow-hidden select-none",
        className,
      )}
      {...props}
    >
      <div
        ref={stageRef}
        tabIndex={0}
        role="listbox"
        aria-label={label}
        aria-activedescendant={count ? `${wheelId}-${active}` : undefined}
        className="focus-visible:outline-foreground absolute inset-0 cursor-grab [touch-action:pan-y_pinch-zoom] outline-none focus-visible:outline-2 focus-visible:-outline-offset-4 active:cursor-grabbing"
        style={{ perspective: `${metrics.depth}px` }}
        onPointerDown={(event) => {
          if (event.button !== 0 || !event.isPrimary) return;
          window.clearTimeout(wheelGesture.current?.timeout);
          wheelGesture.current = null;
          drag.current = {
            id: event.pointerId,
            position:
              event.pointerType === "touch" ? event.clientX : event.clientY,
            moved: false,
          };
        }}
        onPointerMove={(event) => {
          const current = drag.current;
          if (!current || current.id !== event.pointerId) return;
          const touch = event.pointerType === "touch";
          const position = touch ? event.clientX : event.clientY;
          const distance = current.position - position;
          if (!current.moved && Math.abs(distance) < 8) return;
          if (!current.moved) {
            current.moved = true;
            event.currentTarget.setPointerCapture(event.pointerId);
          }
          to(target.current + distance / (touch ? DRAG_UNITS / 3 : DRAG_UNITS));
          current.position = position;
        }}
        onPointerUp={() => {
          if (drag.current?.moved) to(Math.round(target.current));
          drag.current = null;
        }}
        onPointerCancel={() => {
          if (drag.current?.moved) to(Math.round(target.current));
          drag.current = null;
        }}
        onPointerLeave={() => {
          if (!drag.current?.moved) drag.current = null;
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") to(Math.round(target.current) + 1);
          else if (event.key === "ArrowUp") to(Math.round(target.current) - 1);
          else if (event.key === "Home") to(0);
          else if (event.key === "End") to(count);
          else if (
            event.key === "Enter" &&
            event.target === event.currentTarget
          )
            cardRefs.current[active]?.click();
          else return;
          event.preventDefault();
        }}
      >
        <div
          ref={wheelRef}
          className="absolute top-[45%] left-1/2 [transform-style:preserve-3d] lg:top-1/2"
        >
          {items.map((item, i) => {
            const Tag = (item.href ? "a" : "div") as "a";
            return (
              <React.Fragment key={item.title}>
                <Tag
                  id={`${wheelId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  href={item.href}
                  ref={(node: HTMLElement | null) => {
                    cardRefs.current[i] = node;
                  }}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(":focus-visible"))
                      to(i + 1);
                  }}
                  className="group absolute [backface-visibility:hidden]"
                  style={{
                    width: metrics.cardW,
                    height: metrics.cardH,
                    marginLeft: -metrics.cardW / 2,
                    marginTop: -metrics.cardH / 2,
                  }}
                >
                  <span className="bg-muted shadow-foreground/12 relative block size-full overflow-hidden rounded-lg shadow-[0_18px_40px_-18px_var(--tw-shadow-color)]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      draggable={false}
                      fill
                      sizes="(max-width: 1023px) 66vw, (max-width: 2055px) 36vw, 740px"
                      className="object-cover"
                    />
                    {action && item.href ? (
                      <span className="bg-background/80 text-foreground pointer-events-none absolute right-3 bottom-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs opacity-[var(--wheel-open,0)] backdrop-blur-sm lg:translate-y-1 lg:opacity-0 lg:transition lg:group-focus-visible:translate-y-0 lg:group-focus-visible:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                        <svg
                          viewBox="0 0 12 12"
                          className="size-2.5"
                          aria-hidden="true"
                        >
                          <path
                            d="M3 9 9 3M4 3h5v5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {action}
                      </span>
                    ) : null}
                  </span>
                </Tag>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Ring title and front-card title trade places across the transition.
          Type is sized off the measured stage, not vh, so the wheel keeps its
          proportions inside a card as well as at full bleed. */}
      <div
        ref={labelRef}
        className="pointer-events-none absolute inset-x-0 top-[45%] -translate-y-1/2 text-center tracking-tight lg:top-1/2"
        style={{ fontSize: Math.max(16, metrics.title) }}
      >
        {label}
      </div>
      <div
        ref={titleRef}
        className="pointer-events-none absolute top-1/2 left-[7%] hidden max-w-[23%] -translate-y-1/2 text-start leading-tight tracking-tight opacity-0 lg:block"
        style={{ fontSize: Math.max(20, metrics.title) }}
      >
        {items[active]?.title}
      </div>

      <ol className="absolute top-[12%] right-[4%] hidden text-right text-sm leading-[1.6] text-(--studio-muted,var(--muted-foreground)) lg:block">
        {items.map((item, i) => (
          <li key={item.title}>
            <button
              type="button"
              aria-current={i === active ? "true" : undefined}
              onClick={() => to(i + 1)}
              className={cn(
                "focus-visible:outline-foreground cursor-pointer py-1 transition-colors outline-none focus-visible:outline-1 pointer-coarse:min-h-11 pointer-coarse:py-0",
                i === active && "text-foreground font-medium",
              )}
            >
              {item.title}
            </button>
          </li>
        ))}
      </ol>
      {count > 0 && (
        <div className="absolute inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] mx-auto grid max-w-md grid-cols-[2.75rem_1fr_2.75rem] items-center gap-2 rounded-full border border-(--studio-line) bg-background/90 p-1.5 text-center lg:hidden">
          <button
            type="button"
            aria-label="Previous service"
            disabled={active === 0}
            onClick={() => to(Math.max(1, Math.round(target.current)) - 1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-foreground/10 disabled:cursor-default disabled:opacity-30"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <p className="text-sm font-medium">{items[active]?.title}</p>
            <p className="text-xs tabular-nums text-(--studio-muted,var(--muted-foreground))">
              {active + 1} / {count}
            </p>
          </div>
          <button
            type="button"
            aria-label="Next service"
            disabled={active === last}
            onClick={() => to(Math.max(1, Math.round(target.current)) + 1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-foreground/10 disabled:cursor-default disabled:opacity-30"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}

export default WorksWheel;
