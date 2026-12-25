import { CutText } from "@/components/ui/cut-text";
import { WorksWheel } from "@/components/home/works-wheel";
import { serviceSection } from "@/constants/layout-data";
import { services } from "@/constants/services-data";
import type { CSSProperties } from "react";

// Two rows of names that the page slides past each other, behind the wheel.
const half = Math.ceil(services.length / 2);
const rows = [services.slice(0, half), services.slice(half)];
const items = services.map(({ id, shortTitle, image }) => ({
  title: shortTitle,
  image: image.src,
  href: `/services#${id}`,
}));

export function ServiceWheel() {
  return (
    <section
      className="cover wheel ground ground--sage"
      aria-labelledby="services-title"
    >
      <header className="wrap">
        <h2 id="services-title">
          {serviceSection.heading.map((line, index) => (
            <CutText key={line} as="span" delay={index * 0.3}>
              {line}
            </CutText>
          ))}
        </h2>
        <CutText soft delay={0.7} className="lead">
          {serviceSection.summary}
        </CutText>
      </header>
      <div
        className="wheel__track"
        data-wheel-track
        style={{ "--count": services.length } as CSSProperties}
      >
        <div className="wheel__stage">
          <div className="rows" aria-hidden="true">
            {rows.map((row) => (
              <p key={row[0].id}>
                {row.map(({ id, shortTitle }) => (
                  <span key={id}>{shortTitle}</span>
                ))}
              </p>
            ))}
          </div>
          <WorksWheel items={items} {...serviceSection.wheel} />
        </div>
      </div>
    </section>
  );
}
