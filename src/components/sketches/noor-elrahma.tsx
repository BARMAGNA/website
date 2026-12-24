"use client";

import { useState } from "react";

const copy = {
  en: { choose: "Choose", give: "Give", follow: "Follow it", other: "العربية" },
  ar: { choose: "اختر", give: "تبرّع", follow: "تابع الأثر", other: "English" },
} as const;

/** One gift crossing the page. The whole route mirrors with the language. */
export function NoorElrahmaSketch() {
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [gifts, setGifts] = useState(0);
  const text = copy[language];

  return (
    <div
      className="noor"
      lang={language}
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <button
        type="button"
        className="noor__language"
        lang={language === "en" ? "ar" : "en"}
        onClick={() => setLanguage(language === "en" ? "ar" : "en")}
      >
        {text.other}
      </button>
      <div className="noor__route">
        <svg viewBox="0 0 400 150" aria-hidden="true">
          <path d="M30 120C110 120 120 30 200 30S290 120 370 120" />
          {gifts > 0 && <circle key={gifts} r="11" className="noor__gift" />}
        </svg>
      </div>
      <ol>
        <li>{text.choose}</li>
        <li>
          <button type="button" onClick={() => setGifts(gifts + 1)}>
            {text.give}
          </button>
        </li>
        <li key={gifts} data-arrived={gifts > 0 || undefined}>
          {text.follow}
        </li>
      </ol>
    </div>
  );
}
