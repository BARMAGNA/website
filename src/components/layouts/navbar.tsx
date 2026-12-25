"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import {
  brandWordmark,
  layoutLabels,
  navAction,
  navData,
} from "@/constants/layout-data";
import { useScrolled } from "@/hooks/use-scrolled";

/** Slides the light behind the links to the current one. */
function useNavMark(current: string | undefined) {
  const markRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const mark = markRef.current;
    const nav = mark?.parentElement;
    const link = nav?.querySelector<HTMLElement>("a[aria-current]");
    if (!mark || !nav) return;
    if (!link) {
      delete mark.dataset.on;
      return;
    }
    function place(slides: boolean) {
      if (!mark || !link) return;
      mark.style.transition = slides ? "" : "none";
      mark.style.setProperty("--left", `${link.offsetLeft}px`);
      mark.style.setProperty("--width", `${link.offsetWidth}px`);
      if (!slides) {
        void mark.offsetWidth;
        mark.style.transition = "";
      }
    }
    place(mark.dataset.on !== undefined);
    mark.dataset.on = "";
    // The links move closer together while the island closes in.
    let first = true;
    const observer = new ResizeObserver(() => {
      if (!first) place(false);
      first = false;
    });
    observer.observe(nav);
    return () => observer.disconnect();
  }, [current]);

  return markRef;
}

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  // A pressed link lights up at once, before its page has arrived.
  const [pressed, setPressed] = useState({ from: "", href: "" });
  const place = pressed.from === pathname ? pressed.href : pathname;
  const markRef = useNavMark(
    navData.slice(1).find(({ href }) => isCurrent(place, href))?.href,
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headerRef = useScrolled<HTMLElement>();

  return (
    <>
      <a className="skip-link" href="#main-content">
        {layoutLabels.skip}
      </a>
      <header ref={headerRef} className="nav">
        <div className="nav__bar">
          <Link className="nav__brand" href="/" aria-label={layoutLabels.home}>
            <Image {...brandWordmark.light} alt="" loading="eager" />
          </Link>
          <nav aria-label={layoutLabels.mainNavigation} className="nav__links">
            <span ref={markRef} className="nav__mark" aria-hidden="true" />
            {navData.slice(1).map(({ label, href }, index) => (
              <Link
                key={href}
                href={href}
                data-label={label}
                style={{ "--i": index } as CSSProperties}
                aria-current={isCurrent(place, href) ? "page" : undefined}
                onNavigate={() => setPressed({ from: pathname, href })}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Button
            href={navAction.href}
            effect="charge"
            tone="amber"
            className="nav__action"
          >
            {navAction.label}
          </Button>
          <button
            type="button"
            className="nav__toggle"
            onClick={() => dialogRef.current?.showModal()}
            aria-label={layoutLabels.openMenu}
            aria-haspopup="dialog"
          >
            <Menu aria-hidden="true" />
          </button>
        </div>
      </header>
      <dialog
        ref={dialogRef}
        className="menu"
        aria-label={layoutLabels.mainNavigation}
        data-lenis-prevent
      >
        <button
          type="button"
          className="menu__close"
          onClick={() => dialogRef.current?.close()}
          aria-label={layoutLabels.closeMenu}
        >
          <X aria-hidden="true" />
        </button>
        <nav aria-label={layoutLabels.mainNavigation}>
          {navData.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent(pathname, href) ? "page" : undefined}
              onNavigate={() => dialogRef.current?.close()}
            >
              {label}
            </Link>
          ))}
        </nav>
      </dialog>
    </>
  );
}
