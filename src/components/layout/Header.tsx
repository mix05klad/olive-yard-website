import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { localizedHref, type Locale } from "@/i18n/routing";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

export default async function Header({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "header" });

  return (
    <header className="sticky top-0 z-50 w-full bg-ivory/90 backdrop-blur-md border-b border-olive-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo Area */}
        <Link href={localizedHref(locale, "/")} aria-label={t("home")} className="flex items-center h-full py-2">
          <Image
            src="/logo-transparent.png"
            alt={t("logoAlt")}
            width={147}
            height={60}
            className="object-contain h-full w-auto"
            priority={true}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label={t("navigationLabel")} className="hidden md:flex gap-8 font-sans text-sm font-medium tracking-wide uppercase text-earth-900">
          <Link href={localizedHref(locale, "/")} className="hover:text-olive-600 transition-colors">{t("home")}</Link>
          <Link href={localizedHref(locale, "/#story")} className="hover:text-olive-600 transition-colors">{t("story")}</Link>
          <Link href={localizedHref(locale, "/#products")} className="hover:text-olive-600 transition-colors">{t("products")}</Link>
          <Link href={localizedHref(locale, "/#contact")} className="hover:text-olive-600 transition-colors">{t("contact")}</Link>
        </nav>

        {/* Actions (Language Switcher & CTA) */}
        <div className="flex items-center gap-6">
          <LanguageSwitcher locale={locale} label={t("languageLabel")} englishLabel={t("switchToEnglish")} greekLabel={t("switchToGreek")} />
          <Link
            href={localizedHref(locale, "/#contact")}
            className="hidden md:inline-block px-5 py-2.5 bg-olive-600 text-ivory text-xs uppercase font-bold tracking-wider rounded-md hover:bg-olive-700 transition-all shadow-md"
          >
            {t("visitUs")}
          </Link>
        </div>

      </div>
    </header>
  );
}