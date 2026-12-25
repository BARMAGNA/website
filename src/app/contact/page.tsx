import type { Metadata } from "next";
import { ContactLetter } from "@/components/contact/contact-letter";
import { CopyEmail } from "@/components/contact/copy-email";
import { PageFrame } from "@/components/layouts/page-frame";
import { CutText } from "@/components/ui/cut-text";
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
        <figure className="reach__map follow">
          <div aria-hidden="true">
            <span />
          </div>
          <figcaption>Based in {contactData.location}</figcaption>
        </figure>
        <CutText soft now delay={0.5} className="lead muted">
          {contactData.summary}
        </CutText>
        <a href={`mailto:${contactData.email}`} className="reach__email follow">
          {mailbox}
          <wbr />@{host}
        </a>
        <div className="reach__links follow">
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
