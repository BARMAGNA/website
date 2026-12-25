"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { contactForm, contactLetter } from "@/constants/contact-data";
import { useContactDraft } from "@/hooks/use-contact-draft";

/** A message written as a letter. It folds up once the draft is ready. */
export function ContactLetter({ services }: { services: readonly string[] }) {
  const { errors, draft, prepareDraft, clearDraft } = useContactDraft();
  const formRef = useRef<HTMLFormElement>(null);
  const openRef = useRef<HTMLAnchorElement>(null);

  // Links around the site can name the service someone wants to discuss.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("service");
    const boxes = formRef.current?.querySelectorAll<HTMLInputElement>(
      'input[name="services"]',
    );
    for (const box of boxes ?? []) {
      if (box.value === wanted) box.checked = true;
    }
  }, []);

  // Focus follows the letter: to the draft link when it folds, and back to
  // the message when it opens again.
  const wasReady = useRef(false);
  useEffect(() => {
    if (draft) openRef.current?.focus({ preventScroll: true });
    else if (wasReady.current) {
      formRef.current
        ?.querySelector("textarea")
        ?.focus({ preventScroll: true });
    }
    wasReady.current = !!draft;
  }, [draft]);

  return (
    <div
      className="letter ground ground--ivory"
      data-ready={!!draft || undefined}
    >
      <form
        ref={formRef}
        aria-labelledby="letter-title"
        method="post"
        noValidate
        inert={!!draft}
        onSubmit={prepareDraft}
      >
        <div className="letter__fold">
          <h2 id="letter-title" className="sr-only">
            {contactLetter.title}
          </h2>
          <p className="letter__greeting">{contactLetter.greeting}</p>
          {contactForm.fields.map(({ name, label, ...input }) => {
            const error = errors[name]?.[0];
            return (
              <div key={name} className="letter__line">
                <label htmlFor={`letter-${name}`}>
                  <span aria-hidden="true">{contactLetter[name].before}</span>
                  <span className="sr-only">{label}</span>
                </label>
                <input
                  {...input}
                  id={`letter-${name}`}
                  name={name}
                  placeholder={contactLetter[name].placeholder}
                  aria-invalid={!!error}
                  aria-describedby={error ? `letter-${name}-error` : undefined}
                />
                {error && (
                  <p id={`letter-${name}-error`} role="alert">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <fieldset className="letter__fold">
          <legend>{contactLetter.services}</legend>
          {services.map((service) => (
            <label key={service}>
              <input type="checkbox" name="services" value={service} />
              <span>{service}</span>
            </label>
          ))}
        </fieldset>
        <div className="letter__fold">
          <label htmlFor="letter-message">{contactForm.message.label}</label>
          <textarea
            id="letter-message"
            name="message"
            rows={5}
            maxLength={2000}
            required
            placeholder={contactForm.message.placeholder}
            aria-invalid={!!errors.message}
            aria-describedby={
              errors.message ? "letter-message-error" : undefined
            }
          />
          {errors.message && (
            <p id="letter-message-error" role="alert">
              {errors.message[0]}
            </p>
          )}
          <div className="letter__send">
            <Button type="submit">{contactForm.submit}</Button>
            <p className="muted">{contactForm.hint}</p>
          </div>
        </div>
      </form>
      <div className="letter__ready" role="status">
        {draft && (
          <>
            <p>{contactForm.ready}</p>
            <p className="lead">{contactForm.readyDetail}</p>
            <div>
              <a ref={openRef} href={draft} className="button">
                {contactForm.openDraft}
              </a>
              <button type="button" className="link" onClick={clearDraft}>
                {contactForm.edit}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
