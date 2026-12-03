import React from "react";
import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { localizedHref, type Locale } from "@/i18n/routing";

export default async function OurStory({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "story" });

  return (
    <section id="story" className="py-24 bg-olive-100/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Αριστερή Πλευρά: Φωτογραφικό Κολάζ */}
          <div className="relative h-[500px] sm:h-[600px] w-full rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/shop-door.JPG"
              alt={t("storeImageAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-1000 hover:scale-105"
            />
            {/* Διακοσμητικό Badge */}
            <div className="absolute top-6 left-6 bg-ivory/90 backdrop-blur-sm p-4 rounded-lg shadow-md border border-olive-100 text-center">
              <span className="block font-serif text-3xl text-olive-700">1998</span>
              <span className="block font-sans text-[10px] uppercase tracking-widest text-earth-900 font-bold">{t("established")}</span>
            </div>
          </div>

          {/* Δεξιά Πλευρά: Το Αφήγημα */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-block font-sans text-xs uppercase tracking-[0.2em] text-honey-500 font-bold">
                {t("eyebrow")}
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-olive-700 leading-tight">
                {t("headlineFirst")} <br /> {t("headlineSecond")}
              </h2>
            </div>
            
            <div className="font-sans text-earth-900/80 space-y-6 text-lg font-light leading-relaxed">
              <p>
                {t("paragraphOne")}
              </p>
              <p>
                {t("paragraphTwo")}
              </p>
            </div>

            <div className="pt-4">
              <Link
                href={localizedHref(locale, "/#contact")}
                className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-olive-600 text-olive-700 font-sans text-sm font-bold tracking-wider uppercase rounded-md hover:bg-olive-600 hover:text-ivory transition-all duration-300"
              >
                {t("visitStore")}
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}