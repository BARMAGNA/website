import Link from "next/link";
import { aboutData, nameStory } from "@/constants/about-data";
import { contactData } from "@/constants/contact-data";
import { layoutLabels, navData } from "@/constants/layout-data";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer__row wrap">
        <nav aria-label={layoutLabels.footerNavigation}>
          {navData.map(({ label, href }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <p>
          <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
          <a href={contactData.github} target="_blank" rel="noreferrer">
            {contactData.channels.github}
          </a>
          <span>{aboutData.location}</span>
        </p>
      </div>
      <p className="footer__name" lang="ar" dir="rtl" aria-hidden="true">
        {nameStory.arabic}
      </p>
    </footer>
  );
}
