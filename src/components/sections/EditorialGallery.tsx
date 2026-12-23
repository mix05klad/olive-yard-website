
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { galleryPhotos } from "@/data/gallery";
import GalleryGrid from "@/components/ui/GalleryGrid";

export default async function EditorialGallery({
  locale,
}: {
  locale: Locale;
}) {
  const t = await getTranslations({
    locale,
    namespace: "gallery",
  });

  const photos = galleryPhotos.map((photo) => ({
    src: photo.src,
    alt: t(photo.altKey),
  }));

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-ivory py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 text-center space-y-4">
          <h2
            id="gallery-heading"
            className="font-serif text-4xl md:text-5xl text-olive-700"
          >
            {t("headline")}
          </h2>

          <p className="mx-auto max-w-2xl font-sans text-base md:text-lg text-earth-900/80">
            {t("intro")}
          </p>
        </div>

        <GalleryGrid
          photos={photos}
          openLabel={t("openPhoto")}
          closeLabel={t("closePhoto")}
          dialogLabel={t("photoViewer")}
        />

        <div className="mt-10 text-center">
          <a
            href="https://www.instagram.com/olive_yard_by_marinos_1998/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex items-center gap-3
              border border-olive-600
              rounded-md px-7 py-3.5
              font-sans text-sm font-bold
              text-olive-700
              transition-colors
              hover:bg-olive-600 hover:text-ivory
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-olive-600
            "
          >
            {t("instagramLink")}
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
