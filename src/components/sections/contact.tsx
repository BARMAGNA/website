import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import Image from "next/image";
import { ContactForm } from "@/components/contact/contact-form";
import FadeContent from "@/components/ui/fade-content";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactData } from "@/constants/contact-data";

export function ContactSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="studio-about studio-contact-section w-full"
      data-standalone={standalone}
    >
      <div className="studio-container studio-contact">
        <SectionBackdrop text="CONTACT" />
        <div className="studio-contact__intro">
          <FadeContent as="p" className="studio-contact__eyebrow">
            <Send size={13} aria-hidden="true" /> {contactData.title}
          </FadeContent>
          <SectionHeading
            id="contact-title"
            lines={contactData.heading}
            as={standalone ? "h1" : "h2"}
          />
          <FadeContent as="p" className="studio-contact__summary">
            {contactData.summary}
          </FadeContent>
          <FadeContent className="studio-contact__channels" stagger={0.08}>
            <a href={`mailto:${contactData.email}`}>
              <Mail
                className="studio-contact__channel-icon"
                aria-hidden="true"
              />
              <strong>Email us</strong>
              <span>{contactData.email}</span>
              <ArrowUpRight
                className="studio-contact__channel-arrow"
                aria-hidden="true"
              />
            </a>
            <a href={contactData.github} target="_blank" rel="noreferrer">
              <Image
                className="studio-contact__channel-icon"
                src="/tech/github.svg"
                width={24}
                height={24}
                alt=""
              />
              <strong>GitHub</strong>
              <span>BARMAGNA</span>
              <ArrowUpRight
                className="studio-contact__channel-arrow"
                aria-hidden="true"
              />
            </a>
          </FadeContent>
        </div>
        <FadeContent
          className="studio-contact__panel"
          delay={0.12}
          blur={false}
        >
          <ContactForm />
        </FadeContent>
        <FadeContent
          as="figure"
          className="studio-contact__location"
          delay={0.12}
          blur={false}
        >
          <figcaption>
            <MapPin size={15} aria-hidden="true" /> Based in{" "}
            {contactData.location}
          </figcaption>
          <div className="studio-contact__map" aria-hidden="true">
            <span className="studio-contact__map-dot" />
          </div>
        </FadeContent>
      </div>
    </section>
  );
}
