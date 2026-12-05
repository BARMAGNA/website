"use client";

import { useEffect, useRef, useState } from "react";
import { usePageEntrance } from "@/components/layouts/page-entrance";
import { gsap, useGSAP } from "@/lib/gsap";

export function useNavbarAnimation() {
  const phase = usePageEntrance();
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuTimeline = useRef<gsap.core.Timeline | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useGSAP(
    () => {
      if (phase !== "scene") return;

      const select = gsap.utils.selector(headerRef);
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          select("[data-nav-shell]"),
          { y: -32, scale: 0.91, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.7 },
          0.83,
        )
        .fromTo(
          select("[data-nav-link]"),
          { y: 8, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.058 },
          1.06,
        );
    },
    { scope: headerRef, dependencies: [phase], revertOnUpdate: true },
  );

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      if (headerRef.current)
        headerRef.current.dataset.scrolled = String(window.scrollY > 32);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useGSAP(
    () => {
      const dialog = dialogRef.current;
      if (
        !menuOpen ||
        !dialog ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;

      const select = gsap.utils.selector(dialog);
      const sequence = gsap.timeline({
        defaults: { ease: "power3.out" },
        onReverseComplete: () => dialog.close(),
      });
      menuTimeline.current = sequence
        .fromTo(dialog, { yPercent: -105 }, { yPercent: 0, duration: 0.58 }, 0)
        .fromTo(
          select("[data-menu-layer]"),
          { yPercent: -100 },
          { yPercent: 0, duration: 0.58, stagger: 0.095 },
          0.08,
        )
        .fromTo(
          select("[data-menu-link]"),
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48, stagger: 0.065 },
          0.35,
        );
      return () => {
        sequence.kill();
        menuTimeline.current = null;
      };
    },
    { scope: dialogRef, dependencies: [menuOpen], revertOnUpdate: true },
  );

  useEffect(() => {
    if (!menuOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeAtDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };
    desktop.addEventListener("change", closeAtDesktop);
    return () => {
      document.body.style.overflow = previous;
      desktop.removeEventListener("change", closeAtDesktop);
    };
  }, [menuOpen]);

  function openMenu() {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
      setMenuOpen(true);
    }
  }

  function closeMenu(immediate = false) {
    const timeline = menuTimeline.current;
    if (
      !immediate &&
      timeline?.progress() &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      timeline.reverse();
    else dialogRef.current?.close();
  }

  function onDialogClose() {
    setMenuOpen(false);
  }

  return {
    headerRef,
    dialogRef,
    menuOpen,
    openMenu,
    closeMenu,
    onDialogClose,
  };
}
