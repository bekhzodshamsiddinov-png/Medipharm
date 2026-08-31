import type { Metadata } from "next";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { t } from "@/lib/localized";
import { categoryService } from "@/services/categoryService";
import { newsService } from "@/services/newsService";
import { productService } from "@/services/productService";
import { siteContentService } from "@/services/siteContentService";
import { HeroSlider } from "@/components/home/HeroSlider";
import { AboutPreview } from "@/components/home/AboutPreview";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { NewsPreview } from "@/components/home/NewsPreview";
import { ContactCta } from "@/components/home/ContactCta";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const settings = siteContentService.getSiteSettings();
  return {
    title: `${settings.companyName} | ${t(settings.tagline, locale)}`,
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  const slides = siteContentService.getHeroSlides();
  const home = siteContentService.getHomeContent();
  const categories = categoryService.getCategories(locale);
  const featured = productService.getFeaturedProducts(locale, 6);
  const news = newsService.getNews({ locale, page: 1, pageSize: 3 });

  return (
    <>
      <HeroSlider slides={slides} locale={locale} slideLabel={dict.home.heroSlideLabel} />
      <AboutPreview content={home.aboutPreview} locale={locale} />
      <CategoryGrid
        categories={categories}
        content={home.categoriesSection}
        locale={locale}
        viewProductsLabel={dict.common.viewProducts}
      />
      <FeaturedProducts
        products={featured}
        content={home.featuredSection}
        locale={locale}
        viewDetailsLabel={dict.common.viewDetails}
      />
      <NewsPreview
        articles={news.items}
        content={home.newsSection}
        locale={locale}
        readMoreLabel={dict.common.readMore}
      />
      <ContactCta content={home.contactCta} locale={locale} />
    </>
  );
}
