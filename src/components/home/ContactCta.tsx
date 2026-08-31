import type { HomeContent, Locale } from "@/types";
import { t } from "@/lib/localized";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export function ContactCta({ content, locale }: { content: HomeContent["contactCta"]; locale: Locale }) {
  return (
    <section className="bg-brand-green-dark py-16 sm:py-20">
      <Container className="flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-2xl text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight text-white">
          {t(content.heading, locale)}
        </h2>
        <p className="max-w-xl text-white/85">{t(content.description, locale)}</p>
        <ButtonLink href="/contact" variant="light" className="mt-2">
          {t(content.ctaLabel, locale)}
        </ButtonLink>
      </Container>
    </section>
  );
}
