import React from "react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";

const instaPosts = [
  { number: 1, shortcode: "Da7bTWUjRPe" },
  { number: 2, shortcode: "DcJgZZ_FDMp" },
  { number: 3, shortcode: "DbqDMUVnaGT" },
  { number: 4, shortcode: "DbIe5DnFPcZ" },
] as const;

export default async function InstagramFeed({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "instagram" });

  return (
    <section className="py-16 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-sans uppercase tracking-widest text-honey-500 font-bold block mb-2">{t("eyebrow")}</span>
            <h2 className="font-serif text-3xl md:text-4xl text-olive-700">{t("headline")}</h2>
          </div>
          <a
            href="https://www.instagram.com/olive_yard_by_marinos_1998/"
            aria-label={t("profileLabel")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sans text-sm font-bold uppercase tracking-wider text-earth-900 hover:text-olive-600 transition-colors inline-flex items-center gap-2"
          >
            @olive_yard_by_marinos_1998 <span>&rarr;</span>
          </a>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instaPosts.map((post) => (
            <div
              key={post.shortcode}
              className="relative aspect-square rounded-xl overflow-hidden shadow-sm"
            >
              <iframe
                src={`https://www.instagram.com/p/${post.shortcode}/embed/`}
                title={t("postEmbedTitle", { number: post.number })}
                loading="lazy"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}