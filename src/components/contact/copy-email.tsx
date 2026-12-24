"use client";

import { useState } from "react";
import { contactData, contactLetter } from "@/constants/contact-data";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
    } catch {
      // Without clipboard permission the address is still there to select.
      setCopied(false);
    }
  }

  return (
    <button type="button" className="link" onClick={copy}>
      <span role="status">
        {copied ? contactLetter.copied : contactLetter.copy}
      </span>
    </button>
  );
}
