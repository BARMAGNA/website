"use client";

import type { ComponentPropsWithRef, PointerEvent } from "react";

type GlowCardProps = Omit<
  ComponentPropsWithRef<"article">,
  "onPointerEnter" | "onPointerMove" | "onPointerLeave" | "onPointerCancel"
>;

function moveSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;

  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;

  card.style.setProperty(
    "--spotlight-x",
    `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
  );
  card.style.setProperty(
    "--spotlight-y",
    `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
  );
  card.dataset.spotlightActive = "true";
}

function hideSpotlight(event: PointerEvent<HTMLElement>) {
  delete event.currentTarget.dataset.spotlightActive;
}

export function GlowCard(props: GlowCardProps) {
  return (
    <article
      {...props}
      data-spotlight
      onPointerEnter={moveSpotlight}
      onPointerMove={moveSpotlight}
      onPointerLeave={hideSpotlight}
      onPointerCancel={hideSpotlight}
    />
  );
}
