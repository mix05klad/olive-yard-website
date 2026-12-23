import HeroSection from "@/components/sections/HeroSection";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import OurStory from "@/components/sections/OurStory";
import ContactLocation from "@/components/sections/ContactLocation";
import EditorialGallery from "@/components/sections/EditorialGallery";
import Newsletter from "@/components/sections/Newsletter";
import type { Locale } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: Props) {
  const { locale: routeLocale } = await params;
  const locale = routeLocale as Locale;

  return (
    <main>
      <HeroSection locale={locale} />
      <OurStory locale={locale} />
      <FeaturedProducts locale={locale} />
      <EditorialGallery locale={locale} />
      <Newsletter locale={locale} />
      <ContactLocation locale={locale} />
    </main>
  );
}