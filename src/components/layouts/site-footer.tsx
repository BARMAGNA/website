import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { nameStory } from "@/constants/about-data";
import { contactData } from "@/constants/contact-data";
import {
  brandWordmark,
  footerData,
  layoutLabels,
  navAction,
  navData,
} from "@/constants/layout-data";
import { projects } from "@/constants/projects-data";
import { serviceAreas } from "@/constants/services-data";

const columns = [
  { title: footerData.pages, links: navData },
  {
    title: footerData.services,
    links: serviceAreas.map(({ id, title }) => ({
      label: title,
      href: `/services#${id}`,
    })),
  },
  {
    title: footerData.projects,
    links: projects.map(({ id, title }) => ({
      label: title,
      href: `/projects/${id}`,
    })),
  },
];

/** The name fills up like the buttons do while the page reaches its end. */
export function SiteFooter() {
  const [mailbox, host] = contactData.email.split("@");

  return (
    <footer className="footer">
      <div className="footer__card">
        <div className="footer__top">
          <p className="footer__name" lang="ar" dir="rtl" aria-hidden="true">
            {nameStory.arabic}
          </p>
          <p>
            <em>{nameStory.reading}</em>, {nameStory.meaning}
          </p>
          <Button href={navAction.href} tone="amber">
            {navAction.label}
          </Button>
        </div>
        <nav aria-label={layoutLabels.footerNavigation}>
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2>{footerData.contact}</h2>
            <ul>
              <li>
                <a href={`mailto:${contactData.email}`}>
                  {mailbox}
                  <wbr />@{host}
                </a>
              </li>
              <li>
                <a href={contactData.github} target="_blank" rel="noreferrer">
                  {contactData.channels.github}
                </a>
              </li>
              <li>{footerData.location}</li>
            </ul>
          </div>
        </nav>
        <div className="footer__end">
          <Image {...brandWordmark.light} alt="BARMAGNA" />
          <p>{footerData.line}</p>
          <a href="#top">{footerData.top}</a>
        </div>
      </div>
    </footer>
  );
}
