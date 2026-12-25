import Link from "next/link";
import { CutText } from "@/components/ui/cut-text";
import { FitText } from "@/components/ui/fit-text";
import { contactData, contactLetter } from "@/constants/contact-data";
import { services } from "@/constants/services-data";

export function ContactClose() {
  return (
    <section
      className="close"
      data-planet-finale
      aria-labelledby="contact-title"
    >
      <div className="wrap">
        <FitText as="h2" id="contact-title" lines={contactData.heading} />
        <div className="close__body">
          <div>
            <CutText soft delay={0.3} className="lead">
              {contactData.summary}
            </CutText>
            <a href={`mailto:${contactData.email}`} className="close__email">
              {contactData.email}
            </a>
          </div>
          <div>
            <p>{contactLetter.services}</p>
            <ul>
              {services.map(({ id, shortTitle }) => (
                <li key={id}>
                  <Link
                    href={{
                      pathname: "/contact",
                      query: { service: shortTitle },
                    }}
                  >
                    {shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
