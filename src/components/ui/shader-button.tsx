"use client";

import Link from "next/link";

import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { useShaderButton } from "@/hooks/use-shader-button";
import type { ButtonActivity, ButtonEffect } from "@/utils/button-effects";

type ShaderControlProps = (
  | (Omit<ComponentProps<typeof Link>, "ref" | "href"> & { href: string })
  | (Omit<ComponentProps<"button">, "ref"> & { href?: never })
) & { activity?: ButtonActivity };
type ShaderButtonProps = ShaderControlProps & { effect: ButtonEffect };

export function ShaderButton({
  effect,
  activity = "idle",
  className,
  children,
  ...props
}: ShaderButtonProps) {
  const { controlRef, canvasRef } = useShaderButton(effect);
  const attributes = {
    "data-button-effect": effect,
    "data-button-activity": activity,
    "data-effect-state": "fallback",
    className: cn(
      "group/effect relative isolate inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 rounded-[18px] border border-primary/35 bg-card px-6 text-sm font-medium whitespace-nowrap text-foreground shadow-[0_8px_24px_rgb(0_0_0/25%),inset_0_1px_0_color-mix(in_srgb,var(--foreground)_8%,transparent)] transition-[box-shadow,border-color] duration-300 hover:border-primary/65 hover:shadow-[0_12px_30px_color-mix(in_srgb,var(--primary)_14%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-wait motion-reduce:transition-none",
      effect === "tactile"
        ? "h-14 bg-[linear-gradient(0deg,var(--secondary),var(--accent)_52%,var(--primary)_55%,var(--card)_57%)]"
        : "h-11 rounded-xl",
      className,
    ),
  };
  const content = (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -z-10 opacity-0 transition-opacity duration-300 group-data-[effect-state=ready]/effect:opacity-100 motion-reduce:transition-none",
          effect === "tactile"
            ? "inset-0 size-full rounded-[inherit]"
            : "-inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]",
        )}
      />
      {props.href === undefined && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span className="shader-button-fill absolute inset-0 origin-left border-r border-primary/70 bg-linear-to-r from-primary/5 to-primary/20" />
        </span>
      )}
      <span
        className={cn(
          "pointer-events-none relative flex items-center justify-center gap-[inherit] [text-shadow:0_1px_8px_var(--background),0_1px_2px_var(--background)]",
          props.href === undefined && "w-full",
        )}
      >
        {children}
      </span>
    </>
  );
  if (props.href !== undefined) {
    return (
      <Link
        {...props}
        {...attributes}
        ref={(node) => {
          controlRef.current = node;
        }}
      >
        {content}
      </Link>
    );
  }
  return (
    <button
      {...props}
      {...attributes}
      type={props.type ?? "button"}
      ref={(node) => {
        controlRef.current = node;
      }}
    >
      {content}
    </button>
  );
}

export function TactileButton(props: ShaderControlProps) {
  return <ShaderButton {...props} effect="tactile" />;
}

export function InductionButton(props: ShaderControlProps) {
  return <ShaderButton {...props} effect="induction" />;
}
