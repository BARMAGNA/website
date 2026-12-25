"use client";

import { useEffect, useRef } from "react";
import { globeOrigin, globeRoutes } from "@/constants/hero-data";
import { addCanvas, removeCanvas } from "@/lib/gl-canvas";
import { createPlanet, type PlanetView } from "@/lib/planet";

const mix = (from: number, to: number, share: number) =>
  from + (to - from) * share;
const ease = (from: number, to: number, value: number) => {
  const share = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return share * share * share * (share * (share * 6 - 15) + 10);
};

/** Where the dot of the letter nun sits in the Arabic name, in em. */
const dot = { x: 0.558, y: 0.391, radius: 0.096 };

type Stage = {
  width: number;
  height: number;
  hero: number;
  finale: number;
  horizon: number;
  dot: { x: number; y: number; radius: number };
};

/** Offsets that ignore transforms, so moving type can be measured. */
function offsetWithin(element: HTMLElement, root: HTMLElement) {
  let [x, y] = [0, 0];
  let node: HTMLElement | null = element;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

function measure(canvas: HTMLCanvasElement): Stage | null {
  const hero = document.querySelector<HTMLElement>("[data-planet-hero]");
  const finale = document.querySelector<HTMLElement>("[data-planet-finale]");
  const stage = hero?.querySelector<HTMLElement>("[data-planet-stage]");
  const name = stage?.querySelector<HTMLElement>("[data-planet-name]");
  if (!hero || !finale || !stage || !name) return null;
  // The canvas is always one screen; the opening is taller without motion.
  const height = canvas.clientHeight;
  const top = (element: HTMLElement) =>
    element.getBoundingClientRect().top + window.scrollY;
  const copy = hero.querySelector<HTMLElement>("[data-planet-copy]");
  const size = parseFloat(getComputedStyle(name).fontSize);
  const at = offsetWithin(name, stage);
  return {
    width: stage.clientWidth,
    height,
    hero: top(hero),
    // When the bottom of the last section meets the bottom of the screen.
    finale: top(finale) + finale.offsetHeight - height,
    // The planet rises from just under the buttons.
    horizon: Math.max(
      height * 0.55,
      copy ? offsetWithin(copy, hero).y + copy.offsetHeight + 8 : 0,
    ),
    dot: {
      x: at.x + dot.x * size,
      y: at.y + dot.y * size,
      radius: dot.radius * size,
    },
  };
}

/**
 * The whole journey as a function of the scroll offset. Distances are in
 * hundredths of a screen and match the ranges in home.css.
 */
function viewAt(
  stage: Stage,
  scroll: number,
  isStill: boolean,
): Omit<PlanetView, "time"> | null {
  const { width, height } = stage;
  const horizon = Math.min(width * 0.62, height * 0.47);
  const finale = ((scroll - stage.finale) / height) * 100;

  if (finale > -105) {
    const rise = ease(-100, 0, finale);
    const last = Math.min(width * 0.86, height * 0.72);
    return {
      x: width / 2,
      y:
        mix(height + last * 1.3, height * 0.5 + last, rise) -
        // Past that point it leaves with the page.
        Math.max(0, scroll - stage.finale),
      radius: last,
      lat: mix(-34, -14, rise),
      lng: mix(-70, 31, rise),
      routes: ease(-45, 0, finale),
      solid: 0,
    };
  }

  // Without scroll animations the opening is a still picture.
  const at = isStill ? 0 : ((scroll - stage.hero) / height) * 100;
  if (at > 390 || (isStill && scroll >= stage.hero + height)) return null;
  const rise = ease(6, 95, at);
  const land = ease(186, 246, at);
  const full = Math.min(width * 0.36, height * 0.33);
  return {
    x: mix(width / 2, stage.dot.x, land),
    y: mix(
      mix(stage.horizon + horizon, height * 0.5, rise),
      stage.dot.y,
      // It falls a little before it moves across, like something with weight.
      land,
    ),
    radius: mix(mix(horizon, full, rise), stage.dot.radius, land),
    lat: mix(mix(-10, 22, rise), 10, land),
    lng: 24 + ease(0, 250, at) * 367,
    routes: 1 - ease(180, 215, at),
    solid: ease(215, 246, at),
  };
}

/** One planet behind the page. It opens the site, becomes a dot, and closes it. */
export function Planet() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const canvas = addCanvas(host, "planet");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const abort = new AbortController();
    const { signal } = abort;
    let planet: Awaited<ReturnType<typeof createPlanet>> = null;
    let stage: Stage | null = null;
    let frame = 0;
    let hasDrawn = false;
    let turned = 0;
    let speed = 0;
    let grabbed: number | null = null;

    const isPlain = () =>
      still.matches || !CSS.supports("animation-timeline", "view()");

    function draw(now: number) {
      frame = 0;
      if (!planet || !stage || document.hidden) return;
      // One picture is enough while the brand film covers the page.
      if (document.documentElement.dataset.intro === "play" && hasDrawn) {
        frame = requestAnimationFrame(draw);
        return;
      }
      hasDrawn = true;
      const view = viewAt(stage, window.scrollY, isPlain());
      canvas.toggleAttribute("data-away", !view);
      if (!view) return;
      // The still opening scrolls away with its section.
      const leaves = isPlain() && window.scrollY < stage.hero + stage.height;
      canvas.style.translate = leaves
        ? `0 ${stage.hero - window.scrollY}px`
        : "";
      if (grabbed === null) {
        speed *= 0.95;
        turned += speed;
      }
      const drift = still.matches ? 0 : Math.sin(now / 9000) * 16;
      planet.render({
        ...view,
        lng: view.lng - turned - drift,
        time: still.matches ? 1.5 : now / 1000,
      });
      if (!still.matches) frame = requestAnimationFrame(draw);
    }
    function wake() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function resize() {
      stage = measure(canvas);
      if (!stage || !planet) return;
      planet.resize(stage.width, stage.height, stage.width < 768 ? 2 : 1.5);
      wake();
    }

    function onDown(event: PointerEvent) {
      if (event.pointerType !== "mouse" || event.button !== 0 || !stage) return;
      const view = viewAt(stage, window.scrollY, isPlain());
      const target = event.target as Element;
      if (!view || target.closest("a, button, p, h1, h2")) return;
      if (!target.closest("[data-planet-hero], [data-planet-finale]")) return;
      const away = Math.hypot(event.clientX - view.x, event.clientY - view.y);
      if (away > view.radius) return;
      grabbed = event.clientX;
      event.preventDefault();
    }
    function onMove(event: PointerEvent) {
      if (grabbed === null) return;
      speed = (event.clientX - grabbed) * 0.2;
      turned += speed;
      grabbed = event.clientX;
    }
    function onUp() {
      grabbed = null;
    }

    async function start() {
      const response = await fetch("/globe/land.bin", { signal });
      if (!response.ok) return;
      const land = new Int16Array(await response.arrayBuffer());
      const made = await createPlanet(canvas, land, globeOrigin, globeRoutes);
      if (signal.aborted) return made?.destroy();
      planet = made;
      if (!planet) return;
      resize();
      canvas.dataset.ready = "";
      const observer = new ResizeObserver(resize);
      observer.observe(document.body);
      signal.addEventListener("abort", () => observer.disconnect());
      window.addEventListener("resize", resize, { signal });
      window.addEventListener("scroll", wake, { signal, passive: true });
      document.addEventListener("visibilitychange", wake, { signal });
      window.addEventListener("pointerdown", onDown, { signal });
      window.addEventListener("pointermove", onMove, { signal });
      window.addEventListener("pointerup", onUp, { signal });
      window.addEventListener("pointercancel", onUp, { signal });
      still.addEventListener("change", wake, { signal });
      void document.fonts.ready.then(() => !signal.aborted && resize());
    }
    // The plain gradient stays in place if anything here fails.
    start().catch(() => {});

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      planet?.destroy();
      removeCanvas(canvas);
    };
  }, []);

  return <div ref={hostRef} />;
}
