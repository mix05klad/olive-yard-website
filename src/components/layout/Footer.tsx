import React from "react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { localizedHref, type Locale } from "@/i18n/routing";

//comment

export default async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });

  return (
    <footer className="bg-earth-900 text-ivory pt-16 pb-8 border-t border-olive-700">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12 text-center md:text-left">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-3xl text-honey-500">Olive Yard</h4>
            <p className="font-sans text-xs uppercase tracking-widest text-ivory/60 font-bold">By Marinos</p>
            <p className="font-sans text-sm text-ivory/70 font-light max-w-xs mx-auto md:mx-0 mt-4">
              {t("description")}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm uppercase tracking-widest text-honey-500 font-bold mb-6">{t("explore")}</h4>
            <nav className="flex flex-col space-y-3 font-sans text-sm text-ivory/80">
              <Link href={localizedHref(locale, "/")} className="hover:text-honey-500 transition-colors">{t("home")}</Link>
              <Link href={localizedHref(locale, "/#story")} className="hover:text-honey-500 transition-colors">{t("story")}</Link>
              <Link href={localizedHref(locale, "/#products")} className="hover:text-honey-500 transition-colors">{t("products")}</Link>
            </nav>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h4 className="font-sans text-sm uppercase tracking-widest text-honey-500 font-bold mb-6">{t("followUs")}</h4>
            <div className="flex flex-col space-y-3 font-sans text-sm text-ivory/80">
              <a 
                href="https://www.instagram.com/olive_yard_by_marinos_1998/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-honey-500 transition-colors"
              >
                {t("instagram")}
              </a>
              <a 
                href="https://www.facebook.com/OliveYardbyMarinos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-honey-500 transition-colors"
              >
                {t("facebook")}
              </a>
            </div>
          </div>

        </div>

        {/* Copyright & Legal */}
        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="font-sans text-xs text-ivory/50">
            &copy; {new Date().getFullYear()} Olive Yard by Marinos. {t("copyright")}
          </p>
          <div className="font-sans text-xs text-ivory/50 space-x-4">
            <span className="cursor-pointer hover:text-ivory transition-colors">{t("privacyPolicy")}</span>
            <span className="cursor-pointer hover:text-ivory transition-colors">{t("termsOfService")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}