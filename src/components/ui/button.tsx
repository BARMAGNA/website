"use client";

import Link from "next/link";
import { useEffect, useRef, type ComponentProps } from "react";
import {
  lightButton,
  type ButtonEffect,
  type ButtonTone,
} from "@/lib/shader-button";
import { cn } from "@/lib/utils";

type ButtonProps = { effect?: ButtonEffect; tone?: ButtonTone } & (
  | (Omit<ComponentProps<typeof Link>, "ref"> & { href: string })
  | (Omit<ComponentProps<"button">, "ref"> & { href?: undefined })
);

/**
 * The site's button: liquid that follows the pointer for the main action, and
 * a charged edge for the second one. The plain shape underneath is what shows
 * without WebGL or with reduced motion.
 */
export function Button({
  effect = "liquid",
  tone = "sage",
  className,
  children,
  ...props
}: ButtonProps) {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let putOut: (() => void) | undefined;
    function update() {
      putOut?.();
      putOut = undefined;
      if (still.matches || !ref.current || !canvasRef.current) return;
      putOut = lightButton(ref.current, canvasRef.current, effect, tone);
    }
    update();
    still.addEventListener("change", update);
    return () => {
      still.removeEventListener("change", update);
      putOut?.();
    };
  }, [effect, tone]);

  const shared = {
    className: cn("button", className),
    "data-effect": effect,
    "data-tone": tone,
  };
  const content = (
    <>
      <canvas ref={canvasRef} aria-hidden="true" />
      <span className="button__label">{children}</span>
    </>
  );

  if (props.href !== undefined) {
    return (
      <Link
        {...props}
        {...shared}
        ref={(node) => {
          ref.current = node;
        }}
      >
        {content}
      </Link>
    );
  }
  return (
    <button
      type="button"
      {...props}
      {...shared}
      ref={(node) => {
        ref.current = node;
      }}
    >
      {content}
    </button>
  );
}
