"use client";

import { useEffect, useRef } from "react";

const PADDING = 16;
const FRAME_INTERVAL = 1000 / 30;

// The portfolio’s rounded path and octave noise, adapted from React Bits.
function sampleBorder(width: number, height: number, corner: number) {
  const radius = Math.min(corner, width / 2, height / 2);
  const horizontal = width - 2 * radius;
  const vertical = height - 2 * radius;
  const arc = (Math.PI * radius) / 2;
  const lengths = [
    horizontal,
    arc,
    vertical,
    arc,
    horizontal,
    arc,
    vertical,
    arc,
  ];
  const total = lengths.reduce((sum, length) => sum + length, 0);
  const centers = [
    [width - radius, radius],
    [width - radius, height - radius],
    [radius, height - radius],
    [radius, radius],
  ];
  const samples = Math.min(512, Math.max(96, Math.ceil((width + height) / 3)));
  let side = 0;
  let start = 0;

  return Array.from({ length: samples }, (_, index) => {
    const progress = index / samples;
    const distance = progress * total;
    while (side < lengths.length - 1 && distance >= start + lengths[side]) {
      start += lengths[side++];
    }
    const along = distance - start;
    if (side === 0) return { x: radius + along, y: 0, progress };
    if (side === 2) return { x: width, y: radius + along, progress };
    if (side === 4) return { x: width - radius - along, y: height, progress };
    if (side === 6) return { x: 0, y: height - radius - along, progress };

    const indexOfCorner = (side - 1) / 2;
    const [x, y] = centers[indexOfCorner];
    const angle = (indexOfCorner - 1) * (Math.PI / 2) + along / radius;
    return {
      x: x + radius * Math.cos(angle),
      y: y + radius * Math.sin(angle),
      progress,
    };
  });
}

function random(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function octaveNoise(x: number, y: number) {
  const left = Math.floor(x);
  const top = Math.floor(y);
  const fx = x - left;
  const fy = y - top;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const seed = left + top * 57;
  const upper = random(seed) * (1 - u) + random(seed + 1) * u;
  const lower = random(seed + 57) * (1 - u) + random(seed + 58) * u;
  return upper * (1 - v) + lower * v;
}

function borderNoise(progress: number, time: number, seed = 0) {
  let value = 0;
  let amplitude = 1;
  let frequency = 10;
  for (let octave = 0; octave < 6; octave++) {
    value +=
      amplitude *
      (octaveNoise(progress * 8 * frequency + seed, time * frequency * 0.3) -
        0.5);
    amplitude *= 0.7;
    frequency *= 1.6;
  }
  return value * 4.8;
}

export function useElectricOutline<Element extends HTMLElement>() {
  const outlineRef = useRef<Element>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const outline = outlineRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!outline || !canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let points: ReturnType<typeof sampleBorder> = [];
    let frame = 0;
    let previous = 0;
    let time = 0;
    let visible = false;
    let ratio = 1;

    const clear = () => {
      context.clearRect(
        -PADDING,
        -PADDING,
        canvas.width / ratio,
        canvas.height / ratio,
      );
    };

    const draw = (stamp: number) => {
      if (!previous || stamp - previous >= FRAME_INTERVAL - 0.5) {
        time += previous ? Math.min((stamp - previous) / 1000, 0.06) * 0.55 : 0;
        previous = stamp;
        clear();
        context.beginPath();
        points.forEach(({ x, y, progress }, index) => {
          const px = x + borderNoise(progress, time);
          const py = y + borderNoise(progress, time, 100);
          if (index === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        });
        context.closePath();
        context.globalAlpha = 0.22;
        context.lineWidth = 3;
        context.stroke();
        context.globalAlpha = 0.92;
        context.lineWidth = 1.15;
        context.stroke();
      }
      frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      previous = 0;
    };

    const sync = () => {
      stop();
      if (reducedMotion.matches) clear();
      else if (visible && !document.hidden && points.length)
        frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const { width, height } = outline.getBoundingClientRect();
      const radius =
        Number.parseFloat(getComputedStyle(outline).borderTopLeftRadius) || 0;
      points = width && height ? sampleBorder(width, height, radius) : [];
      ratio = Math.min(window.devicePixelRatio || 1, 1.25);
      const canvasWidth = width + PADDING * 2;
      const canvasHeight = height + PADDING * 2;
      canvas.width = Math.round(canvasWidth * ratio);
      canvas.height = Math.round(canvasHeight * ratio);
      canvas.style.width = `${canvasWidth}px`;
      canvas.style.height = `${canvasHeight}px`;
      context.setTransform(
        ratio,
        0,
        0,
        ratio,
        PADDING * ratio,
        PADDING * ratio,
      );
      context.strokeStyle = getComputedStyle(canvas).color;
      context.lineJoin = "round";
      sync();
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(outline);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    visibilityObserver.observe(outline);
    document.addEventListener("visibilitychange", sync);
    reducedMotion.addEventListener("change", sync);

    return () => {
      stop();
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  return { outlineRef, canvasRef };
}
