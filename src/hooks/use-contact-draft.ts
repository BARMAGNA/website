"use client";

import { type SubmitEvent, useState } from "react";
import { z } from "zod";
import { contactData, contactForm } from "@/constants/contact-data";

const contactSchema = z.object({
  name: z.string().trim().min(2, contactForm.errors.name).max(100),
  email: z.string().trim().max(254).pipe(z.email(contactForm.errors.email)),
  company: z.string().trim().max(120),
  message: z.string().trim().min(10, contactForm.errors.message).max(2000),
  services: z.array(z.string()),
});

export function useContactDraft() {
  const [errors, setErrors] = useState<
    z.ZodFlattenedError<z.infer<typeof contactSchema>>["fieldErrors"]
  >({});
  const [draft, setDraft] = useState("");

  function prepareDraft(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const result = contactSchema.safeParse({
      ...Object.fromEntries(values),
      services: values.getAll("services"),
    });

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors);
      const field = form.elements.namedItem(
        String(result.error.issues[0].path[0]),
      );
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const { name, email, company, message, services } = result.data;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      ...(company ? [`Company: ${company}`] : []),
      ...(services.length > 0 ? [`Services: ${services.join(", ")}`] : []),
      "",
      message,
    ].join("\r\n");
    const subject = encodeURIComponent(contactForm.subject);
    setErrors({});
    setDraft(
      `mailto:${contactData.email}?subject=${subject}&body=${encodeURIComponent(body)}`,
    );
  }

  function clearDraft() {
    if (draft) setDraft("");
  }

  return { errors, draft, prepareDraft, clearDraft };
}
