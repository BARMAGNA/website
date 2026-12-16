"use client";

import { ArrowUpRight } from "lucide-react";
import { type SubmitEvent, useState } from "react";
import { z } from "zod";
import { InductionButton } from "@/components/ui/shader-button";
import { contactData } from "@/constants/contact-data";
import { useElectricOutline } from "@/hooks/use-electric-outline";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  email: z
    .string()
    .trim()
    .max(254)
    .pipe(z.email("Enter a valid email address.")),
  company: z.string().trim().max(120),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more about your project.")
    .max(2000),
});

const fields = [
  {
    name: "name",
    label: "Full name",
    placeholder: "Your name",
    type: "text",
    autoComplete: "name",
    maxLength: 100,
    required: true,
  },
  {
    name: "email",
    label: "Email address",
    placeholder: "you@example.com",
    type: "email",
    autoComplete: "email",
    maxLength: 254,
    required: true,
  },
  {
    name: "company",
    label: "Company (optional)",
    placeholder: "Company or project name",
    type: "text",
    autoComplete: "organization",
    maxLength: 120,
    required: false,
  },
] as const;

export function ContactForm() {
  const { outlineRef, canvasRef } = useElectricOutline<HTMLFormElement>();
  const [errors, setErrors] = useState<
    z.ZodFlattenedError<z.infer<typeof contactSchema>>["fieldErrors"]
  >({});
  const [draft, setDraft] = useState("");

  function prepareDraft(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const result = contactSchema.safeParse(
      Object.fromEntries(new FormData(form)),
    );

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      const field = form.elements.namedItem(
        String(result.error.issues[0].path[0]),
      );
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const { name, email, company, message } = result.data;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      ...(company ? [`Company: ${company}`] : []),
      "",
      message,
    ].join("\r\n");
    const subject = encodeURIComponent("Project inquiry | BARMAGNA");
    setErrors({});
    setDraft(
      `mailto:${contactData.email}?subject=${subject}&body=${encodeURIComponent(body)}`,
    );
  }

  return (
    <form
      ref={outlineRef}
      className="studio-contact__form"
      aria-labelledby="contact-form-title"
      method="post"
      noValidate
      onSubmit={prepareDraft}
      onChange={() => {
        if (draft) setDraft("");
      }}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="studio-contact__electric"
      />
      <h2 id="contact-form-title" className="studio-contact__form-title">
        Tell us about your project
      </h2>
      <div className="studio-contact__fields">
        {fields.map(({ name, label, ...input }) => (
          <div className="studio-contact__field" key={name}>
            <label htmlFor={`contact-${name}`}>{label}</label>
            <input
              id={`contact-${name}`}
              name={name}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={
                errors[name] ? `contact-${name}-error` : undefined
              }
              {...input}
            />
            {errors[name] && (
              <p id={`contact-${name}-error`} role="alert">
                {errors[name][0]}
              </p>
            )}
          </div>
        ))}
        <div className="studio-contact__field">
          <label htmlFor="contact-message">Your message</label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="What are you building, and where do you need a hand?"
            maxLength={2000}
            required
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
          />
          {errors.message && (
            <p id="contact-message-error" role="alert">
              {errors.message[0]}
            </p>
          )}
        </div>
      </div>
      <div className="studio-contact__actions">
        <InductionButton type="submit" className="studio-contact__submit">
          Prepare message <ArrowUpRight size={16} aria-hidden="true" />
        </InductionButton>
        {draft && (
          <a href={draft}>
            Open email draft <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </div>
      <p className="studio-contact__hint">
        <span role="status">
          {draft
            ? "Draft ready. Open it in your email app to send."
            : "This prepares a draft for your email app."}
        </span>{" "}
        {!draft && (
          <a href={`mailto:${contactData.email}`}>Email us directly.</a>
        )}
      </p>
    </form>
  );
}
