import type { Metadata } from "next";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { t } from "@/lib/localized";
import { siteContentService } from "@/services/siteContentService";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { SafeImage } from "@/components/ui/SafeImage";
import { ButtonLink } from "@/components/ui/Button";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const about = siteContentService.getAboutContent();
  return { title: t(about.heading, locale) };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const about = siteContentService.getAboutContent();

  return (
    <>
      <PageBanner
        heading={dict.aboutPage.heading}
        breadcrumb={[
          { label: dict.common.breadcrumbHome, href: `/${locale}` },
          { label: dict.aboutPage.heading },
        ]}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl lg:sticky lg:top-28">
            <SafeImage
              src={about.image}
              alt={t(about.heading, locale)}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-green">
              {t(about.label, locale)}
            </p>
            <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight text-brand-ink">
              {t(about.heading, locale)}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-brand-muted">
              {about.description.map((paragraph, i) => (
                <p key={i}>{t(paragraph, locale)}</p>
              ))}
            </div>

            <div className="mt-10 rounded-xl border border-brand-border bg-brand-green-light/60 p-6">
              <h3 className="text-lg font-semibold text-brand-ink">{dict.aboutPage.missionLabel}</h3>
              <p className="mt-3 text-base leading-relaxed text-brand-muted">{t(about.mission, locale)}</p>
            </div>

            <ButtonLink href="/contact" className="mt-8">
              {t(about.ctaLabel, locale)}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
