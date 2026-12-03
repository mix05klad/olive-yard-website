import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "el"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export function localizedHref(locale: Locale, href: string) {
  const suffixIndex = href.search(/[?#]/);
  const pathname = suffixIndex < 0 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : href.slice(suffixIndex);
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  const localizedPathname = pathname === "/" ? prefix || "/" : `${prefix}${pathname}`;

  return `${localizedPathname}${suffix}`;
}