import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageFrame } from "@/components/layouts/page-frame";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import { serviceSection } from "@/constants/layout-data";
import {
  getServices,
  serviceAreas,
  servicesPage,
} from "@/constants/services-data";
import { technologyGroups } from "@/constants/technology-data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: serviceSection.label,
  description: serviceSection.summary,
};

// Each area has its own ground and its own arrangement in pages.css.
const grounds: Readonly<Record<string, string>> = {
  "area-systems": "ground ground--ivory",
  "area-motion": "ground ground--sage",
};

export default function ServicesPage() {
  return (
    <PageFrame className="services">
      <header className="services__header wrap">
        <FitText as="h1" lines={servicesPage.heading} />
        <CutText soft now delay={0.5} className="lead">
          {servicesPage.summary}
        </CutText>
        <nav aria-label={servicesPage.areas} className="follow">
          {serviceAreas.map(({ id, title }) => (
            <a key={id} href={`#${id}`} className="link">
              {title}
            </a>
          ))}
        </nav>
      </header>
      {serviceAreas.map((area) => (
        <section
          key={area.id}
          id={area.id}
          aria-labelledby={`${area.id}-title`}
          className={cn("area", area.id, grounds[area.id])}
        >
          <div className="area__intro wrap">
            <CutText as="h2" id={`${area.id}-title`}>
              {area.title}
            </CutText>
            <CutText soft delay={0.3} className="lead muted">
              {area.summary}
            </CutText>
          </div>
          <div className="area__services">
            {getServices(area.services).map((service) => (
              <article key={service.id} id={service.id}>
                <div className="area__image">
                  <Image
                    src={service.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 64rem) 55vw, 100vw"
                  />
                </div>
                <div className="area__copy">
                  <p className="area__problem">{service.problem}</p>
                  <h3>{service.title}</h3>
                  <p className="muted">{service.description}</p>
                  <ul>
                    {service.deliverables.map((deliverable) => (
                      <li key={deliverable}>{deliverable}</li>
                    ))}
                  </ul>
                  <Link
                    href={{
                      pathname: "/contact",
                      query: { service: service.shortTitle },
                    }}
                    className="link"
                    aria-label={`${servicesPage.discuss}: ${service.shortTitle}`}
                  >
                    {servicesPage.discuss}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
      <section className="tools wrap" aria-labelledby="tools-title">
        <CutText as="h2" id="tools-title">
          {servicesPage.tools}
        </CutText>
        <dl>
          {technologyGroups.map(({ label, logos }) => (
            <div key={label}>
              <dt className="muted">{label}</dt>
              {logos.map(({ name, icon }) => (
                <dd key={name}>
                  {/* Small static SVGs, which the image optimizer skips. */}
                  <Image
                    src={`/tech/${icon}.svg`}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                  />
                  {name}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </section>
    </PageFrame>
  );
}
