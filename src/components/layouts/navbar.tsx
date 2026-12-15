"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { brandWordmarkUrl, navData } from "@/constants/layout-data";
import { useNavbarAnimation } from "@/hooks/use-navbar-animation";
import { InductionButton } from "@/components/ui/shader-button";

export function Navbar() {
  const activePath = usePathname();
  const { headerRef, dialogRef, menuOpen, openMenu, closeMenu, onDialogClose } =
    useNavbarAnimation();

  return (
    <>
      <a className="studio-skip-link" href="#main-content">
        Skip to content
      </a>
      <header ref={headerRef} className="studio-nav">
        <div data-nav-shell className="studio-container studio-nav__shell">
          <Link
            className="studio-nav__brand"
            data-nav-reveal
            href="/"
            aria-label="Barmagna home"
          >
            <Image
              src={brandWordmarkUrl}
              alt=""
              width={165}
              height={55}
              priority
            />
          </Link>
          <nav aria-label="Main navigation" className="studio-nav__links">
            {navData.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                data-nav-reveal
                aria-current={activePath === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="studio-nav__actions">
            <InductionButton
              href="/contact"
              className="studio-nav__contact"
              data-nav-reveal
            >
              Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
            </InductionButton>
            <button
              type="button"
              className="studio-nav__menu-button"
              data-nav-reveal
              onClick={openMenu}
              aria-label="Open navigation"
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
            >
              <Menu size={21} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialogRef}
        data-lenis-prevent
        id="mobile-navigation"
        className="studio-menu"
        aria-labelledby="mobile-menu-title"
        onClose={onDialogClose}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        <div
          className="studio-menu__layer studio-menu__layer--warm"
          data-menu-layer
          aria-hidden="true"
        />
        <div
          className="studio-menu__layer studio-menu__layer--sage"
          data-menu-layer
          aria-hidden="true"
        />
        <div
          className="studio-menu__layer"
          data-menu-layer
          aria-hidden="true"
        />
        <div className="studio-menu__content">
          <div className="studio-menu__heading">
            <p id="mobile-menu-title">Explore Barmagna</p>
            <button
              type="button"
              className="studio-menu__close"
              onClick={() => closeMenu()}
              aria-label="Close navigation"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {navData.map(({ label, href }, index) => (
              <Link
                key={href}
                href={href}
                data-menu-link
                aria-current={activePath === href ? "page" : undefined}
                onNavigate={() => closeMenu(true)}
              >
                <span className="studio-menu__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
