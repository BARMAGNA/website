import type { Metadata } from "next";
import { ContactLetter } from "@/components/contact/contact-letter";
import { CopyEmail } from "@/components/contact/copy-email";
import { PageFrame } from "@/components/layouts/page-frame";
import { FitText } from "@/components/ui/fit-text";
import { contactData } from "@/constants/contact-data";
import { services } from "@/constants/services-data";

export const metadata: Metadata = {
  title: contactData.title,
  description: contactData.summary,
};

export default function ContactPage() {
  const [mailbox, host] = contactData.email.split("@");

  return (
    <PageFrame className="reach">
      <header className="reach__header">
        <FitText as="h1" lines={contactData.heading} />
        <figure className="reach__map">
          <div aria-hidden="true">
            <span />
          </div>
          <figcaption>Based in {contactData.location}</figcaption>
        </figure>
        <p className="lead muted">{contactData.summary}</p>
        <a href={`mailto:${contactData.email}`} className="reach__email">
          {mailbox}
          <wbr />@{host}
        </a>
        <div className="reach__links">
          <CopyEmail />
          <a
            href={contactData.github}
            target="_blank"
            rel="noreferrer"
            className="link"
          >
            {contactData.channels.github}
          </a>
        </div>
      </header>
      <ContactLetter services={services.map(({ shortTitle }) => shortTitle)} />
    </PageFrame>
  );
}
