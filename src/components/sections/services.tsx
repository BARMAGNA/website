import Link from "next/link";
import FadeContent from "@/components/ui/fade-content";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { WorksWheel, type WorksWheelItem } from "@/components/ui/works-wheel";
import { serviceSection } from "@/constants/layout-data";
import { services } from "@/constants/services-data";

export function ServicesSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const items: WorksWheelItem[] = services.map((service) => ({
    title: service.shortTitle,
    image: service.image.src,
    href: `${standalone ? "" : "/services"}#${service.id}`,
  }));

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="studio-about w-full"
      data-standalone={standalone}
    >
      <header className="studio-container studio-about__header">
        <SectionBackdrop text={serviceSection.label} />
        <FadeContent as="span" className="studio-about__eyebrow">
          {serviceSection.label}
        </FadeContent>
        <SectionHeading
          id="services-title"
          lines={serviceSection.heading}
          as={standalone ? "h1" : "h2"}
        />
        <FadeContent as="p" delay={0.1}>
          {serviceSection.summary}
        </FadeContent>
      </header>
      <FadeContent className="h-svh w-full" blur={false}>
        <WorksWheel items={items} label="Our services" action="View" />
      </FadeContent>
      {standalone && (
        <div className="studio-container grid gap-x-16 gap-y-10 pt-12 sm:grid-cols-2">
          {services.map((service) => (
            <article
              id={service.id}
              key={service.id}
              aria-labelledby={`${service.id}-title`}
              className="scroll-mt-28"
            >
              <FadeContent stagger={0.075} className="space-y-3">
                <h2
                  id={`${service.id}-title`}
                  className="text-xl font-semibold tracking-tight sm:text-2xl"
                >
                  {service.title}
                </h2>
                <p className="max-w-prose text-pretty text-(--studio-muted)">
                  {service.description}
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-(--studio-sage)">
                  {service.deliverables.map((deliverable) => (
                    <li key={deliverable}>{deliverable}</li>
                  ))}
                </ul>
              </FadeContent>
            </article>
          ))}
          <Link
            href="/contact"
            className="w-fit text-sm font-medium text-(--studio-sage) hover:underline"
          >
            Discuss your project
          </Link>
        </div>
      )}
    </section>
  );
}
