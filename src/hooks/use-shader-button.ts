"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle, Vec2, Vec3 } from "ogl";
import { usePageEntrance } from "@/components/layouts/page-entrance";
import {
  createButtonMotion,
  advanceButtonMotion,
  moveButtonLiquid,
  updateButtonActivity,
  type ButtonEffect,
} from "@/utils/button-effects";
import {
  buttonVertex,
  tactileFragment,
  inductionFragment,
} from "@/lib/button-shaders";

export function useShaderButton(effect: ButtonEffect) {
  const controlRef = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const enabled = usePageEntrance() === "ready";

  useEffect(() => {
    const control = controlRef.current;
    const canvas = canvasRef.current;
    if (!control || !canvas) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = createButtonMotion();
    let visible = false,
      hovered = false,
      focused = false,
      lost = false,
      unavailable = false;
    let frame = 0,
      previous = 0;
    let renderer: Renderer | undefined;
    let program: Program | undefined;
    let mesh: Mesh | undefined;
    let disposeGraphics: (() => void) | undefined;

    const resize = () => {
      if (!renderer || !program || lost) return;
      renderer.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      // OGL writes inline canvas dimensions. Measure the control, never the resized canvas.
      const bleed = effect === "induction" ? 24 : 0;
      renderer.setSize(
        Math.max(1, control.clientWidth + bleed),
        Math.max(1, control.clientHeight + bleed),
      );
      program.uniforms.u_res.value.set(canvas.width, canvas.height);
    };
    const initialize = () => {
      try {
        renderer = new Renderer({
          canvas,
          width: control.clientWidth,
          height: control.clientHeight,
          alpha: true,
          depth: false,
          antialias: false,
          dpr: 1,
          powerPreference: "low-power",
        });
      } catch {
        unavailable = true;
        control.dataset.effectState = "fallback";
        return;
      }
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      const styles = getComputedStyle(control);
      const color = (token: string) => {
        const hex = Number.parseInt(
          styles.getPropertyValue(token).trim().slice(1),
          16,
        );
        return new Vec3(
          ((hex >> 16) & 255) / 255,
          ((hex >> 8) & 255) / 255,
          (hex & 255) / 255,
        );
      };
      const geometry = new Triangle(gl);
      program = new Program(gl, {
        vertex: buttonVertex,
        fragment: effect === "tactile" ? tactileFragment : inductionFragment,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          u_res: { value: new Vec2(1, 1) },
          u_time: { value: 0 },
          u_level: { value: motion.level },
          u_tilt: { value: motion.tilt },
          u_slosh: { value: motion.slosh },
          u_arcs: { value: motion.arcs },
          u_flash: { value: motion.flash },
          u_primary: { value: color("--primary") },
          u_surface: { value: color("--card") },
          u_depth: { value: color("--secondary") },
          u_foreground: { value: color("--foreground") },
          u_warm: { value: color("--warm") },
        },
      });
      mesh = new Mesh(gl, { geometry, program });
      const createdProgram = program;
      disposeGraphics = () => {
        geometry.remove();
        createdProgram.remove();
      };
      resize();
    };
    const draw = (now: number) => {
      frame = 0;
      if (!renderer || !program || !mesh || lost) return;
      updateInteraction();
      advanceButtonMotion(motion, (now - previous) / 1000);
      previous = now;
      program.uniforms.u_time.value = motion.time;
      program.uniforms.u_level.value = motion.level;
      program.uniforms.u_tilt.value = motion.tilt;
      program.uniforms.u_slosh.value = motion.slosh;
      program.uniforms.u_arcs.value = motion.arcs;
      program.uniforms.u_flash.value = motion.flash;
      renderer.render({ scene: mesh });
      control.dataset.effectState = "ready";
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (preference.matches || lost) control.dataset.effectState = "fallback";
      if (
        !visible ||
        document.hidden ||
        preference.matches ||
        lost ||
        unavailable ||
        !enabled
      )
        return;
      if (!renderer) initialize();
      if (!renderer || unavailable) return;
      previous = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const updateInteraction = () => {
      // React updates this attribute without tearing down the WebGL renderer.
      const activity = control.dataset.buttonActivity;
      updateButtonActivity(
        motion,
        activity === "preparing" || activity === "ready" ? activity : "idle",
        hovered || focused,
      );
    };
    const enter = () => {
      hovered = true;
      updateInteraction();
    };
    const leave = () => {
      hovered = false;
      motion.lastX = null;
      motion.tiltTarget = 0;
      updateInteraction();
    };
    const focus = () => {
      focused = true;
      motion.slosh = Math.min(1.4, motion.slosh + 0.5);
      updateInteraction();
    };
    const blur = () => {
      focused = false;
      updateInteraction();
    };
    const move = (event: Event) => {
      if (
        !(event instanceof PointerEvent) ||
        effect !== "tactile" ||
        preference.matches
      )
        return;
      const bounds = control.getBoundingClientRect();
      moveButtonLiquid(
        motion,
        (event.clientX - bounds.left) / Math.max(1, bounds.width),
      );
    };
    const activate = () => {
      // Submit feedback starts only after validation changes the activity.
      if (control instanceof HTMLButtonElement && control.type === "submit")
        return;
      motion.gulp = 1;
      motion.flash = 1;
      motion.slosh = Math.min(1.4, motion.slosh + 0.7);
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      lost = true;
      sync();
    };
    const contextRestored = () => {
      disposeGraphics?.();
      renderer = undefined;
      program = undefined;
      mesh = undefined;
      lost = false;
      sync();
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const size = new ResizeObserver(resize);
    visibility.observe(control);
    size.observe(control);
    control.addEventListener("pointerenter", enter);
    control.addEventListener("pointerleave", leave);
    control.addEventListener("pointermove", move);
    control.addEventListener("focus", focus);
    control.addEventListener("blur", blur);
    control.addEventListener("click", activate);
    canvas.addEventListener("webglcontextlost", contextLost);
    canvas.addEventListener("webglcontextrestored", contextRestored);
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", sync);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      control.removeEventListener("pointerenter", enter);
      control.removeEventListener("pointerleave", leave);
      control.removeEventListener("pointermove", move);
      control.removeEventListener("focus", focus);
      control.removeEventListener("blur", blur);
      control.removeEventListener("click", activate);
      canvas.removeEventListener("webglcontextlost", contextLost);
      canvas.removeEventListener("webglcontextrestored", contextRestored);
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", sync);
      disposeGraphics?.();
      renderer?.gl.getExtension("WEBGL_lose_context")?.loseContext();
      control.dataset.effectState = "fallback";
    };
  }, [effect, enabled]);

  return { controlRef, canvasRef };
}
