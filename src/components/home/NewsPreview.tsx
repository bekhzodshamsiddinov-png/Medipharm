import type { HomeContent, Locale, ResolvedNewsArticle } from "@/types";
import { t } from "@/lib/localized";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { NewsCard } from "@/components/news/NewsCard";

export function NewsPreview({
  articles,
  content,
  locale,
  readMoreLabel,
}: {
  articles: ResolvedNewsArticle[];
  content: HomeContent["newsSection"];
  locale: Locale;
  readMoreLabel: string;
}) {
  if (articles.length === 0) return null;

  return (
    <section className="bg-brand-gray/60 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            label={t(content.label, locale)}
            heading={t(content.heading, locale)}
            description={t(content.description, locale)}
          />
          <ButtonLink href="/news" variant="outline" className="shrink-0">
            {t(content.ctaLabel, locale)}
          </ButtonLink>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} locale={locale} readMoreLabel={readMoreLabel} />
          ))}
        </div>
      </Container>
    </section>
  );
}
