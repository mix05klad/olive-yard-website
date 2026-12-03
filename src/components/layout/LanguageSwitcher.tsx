"use client";

import { localizedHref, type Locale } from "@/i18n/routing";

type Props = {
  locale: Locale;
  label: string;
  englishLabel: string;
  greekLabel: string;
};

export default function LanguageSwitcher({ locale, label, englishLabel, greekLabel }: Props) {
  function changeLocale(nextLocale: Locale) {
    if (nextLocale === locale) return;

    const path = window.location.pathname.replace(/^\/(en|el)(?=\/|$)/, "") || "/";
    const destination = localizedHref(
      nextLocale,
      `${path}${window.location.search}${window.location.hash}`,
    );
    window.location.assign(destination);
  }

  return (
    <div role="group" aria-label={label} className="flex items-center gap-2 font-sans text-sm font-bold">
      <button
        type="button"
        aria-label={englishLabel}
        aria-pressed={locale === "en"}
        onClick={() => changeLocale("en")}
        className="cursor-pointer hover:text-olive-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-600"
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        aria-label={greekLabel}
        aria-pressed={locale === "el"}
        onClick={() => changeLocale("el")}
        className="cursor-pointer hover:text-olive-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-600"
      >
        EL
      </button>
    </div>
  );
}