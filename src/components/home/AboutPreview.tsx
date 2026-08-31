import type { HomeContent, Locale } from "@/types";
import { t } from "@/lib/localized";
import { Container } from "@/components/ui/Container";
import { SafeImage } from "@/components/ui/SafeImage";
import { ButtonLink } from "@/components/ui/Button";

export function AboutPreview({ content, locale }: { content: HomeContent["aboutPreview"]; locale: Locale }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 aspect-[4/3] w-full overflow-hidden rounded-2xl lg:order-1">
          <SafeImage
            src={content.image}
            alt={t(content.heading, locale)}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-green">
            {t(content.label, locale)}
          </p>
          <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight text-brand-ink">
            {t(content.heading, locale)}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-brand-muted">{t(content.description, locale)}</p>
          <ButtonLink href="/about" variant="outline" className="mt-8">
            {t(content.ctaLabel, locale)}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
