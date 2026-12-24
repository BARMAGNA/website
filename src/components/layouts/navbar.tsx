"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import {
  brandWordmark,
  layoutLabels,
  navAction,
  navData,
} from "@/constants/layout-data";
import { useScrolled } from "@/hooks/use-scrolled";

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headerRef = useScrolled<HTMLElement>();

  return (
    <>
      <a className="skip-link" href="#main-content">
        {layoutLabels.skip}
      </a>
      <header ref={headerRef} className="nav">
        <div className="nav__bar wrap">
          <Link className="nav__brand" href="/" aria-label={layoutLabels.home}>
            <Image {...brandWordmark.light} alt="" loading="eager" />
          </Link>
          <nav aria-label={layoutLabels.mainNavigation} className="nav__links">
            {navData.slice(1).map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                data-label={label}
                aria-current={isCurrent(pathname, href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link href={navAction.href} className="nav__action">
            {navAction.label}
          </Link>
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
