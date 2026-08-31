import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "../globals.css";
import { LOCALES, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { I18nProvider } from "@/i18n/I18nProvider";
import { inter, notoSansSC } from "@/lib/fonts";
import { t } from "@/lib/localized";
import { categoryService } from "@/services/categoryService";
import { siteContentService } from "@/services/siteContentService";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import type { Locale } from "@/types";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const settings = siteContentService.getSiteSettings();
  const tagline = t(settings.tagline, locale);

  return {
    title: {
      default: `${settings.companyName} — ${tagline}`,
      template: `%s | ${settings.companyName}`,
    },
    description: tagline,
    metadataBase: new URL("https://medipharm.example.com"),
    alternates: {
      languages: Object.fromEntries(LOCALES.map((l) => [l, `/${l}`])),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) {
    notFound();
  }
  const locale: Locale = rawLocale;

  const dict = getDictionary(locale);
  const settings = siteContentService.getSiteSettings();
  const contactInfo = siteContentService.getContactInfo();
  const categories = categoryService.getCategories(locale);

  return (
    <html lang={locale} className={`${inter.variable} ${notoSansSC.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-brand-ink antialiased">
        <I18nProvider locale={locale} dict={dict}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-green focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Suspense fallback={<div className="h-20 lg:h-22" />}>
            <Header locale={locale} dict={dict} categories={categories} companyName={settings.companyName} />
          </Suspense>
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer
            locale={locale}
            dict={dict}
            categories={categories}
            contactInfo={contactInfo}
            companyName={settings.companyName}
            tagline={t(settings.tagline, locale)}
          />
        </I18nProvider>
      </body>
    </html>
  );
}
