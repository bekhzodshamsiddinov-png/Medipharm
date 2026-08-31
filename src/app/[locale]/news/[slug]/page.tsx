import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Calendar } from "lucide-react";
import { LOCALES, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { newsService } from "@/services/newsService";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SafeImage } from "@/components/ui/SafeImage";
import { ButtonLink } from "@/components/ui/Button";
import { NewsCard } from "@/components/news/NewsCard";
import type { Locale } from "@/types";
import { newsArticles } from "@/data/news";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => newsArticles.map((article) => ({ locale, slug: article.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const article = newsService.getNewsBySlug(slug, locale);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  const article = newsService.getNewsBySlug(slug, locale);
  if (!article) {
    notFound();
  }

  const related = newsService.getRelatedNews(article.slug, locale, 3);

  return (
    <>
      <Container className="py-6 sm:py-8">
        <Breadcrumb
          items={[
            { label: dict.common.breadcrumbHome, href: `/${locale}` },
            { label: dict.nav.news, href: `/${locale}/news` },
            { label: article.title },
          ]}
        />
      </Container>

      <article className="pb-16 sm:pb-20">
        <Container className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-wide text-brand-muted">
            <Calendar className="h-4 w-4" aria-hidden />
            {formatDate(article.date, locale)}
          </span>
          <h1 className="mt-3 text-[clamp(1.6rem,3.2vw,2.5rem)] font-semibold leading-tight text-brand-ink">
            {article.title}
          </h1>

          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl bg-brand-gray">
            <SafeImage src={article.coverImage} alt={article.title} fill priority sizes="(min-width: 1024px) 768px, 100vw" className="object-cover" />
          </div>

          <div className="prose-content mt-8 space-y-5 text-base leading-relaxed text-brand-ink/90">
            {article.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10">
            <ButtonLink href="/news" variant="outline">
              {dict.common.backToNews}
            </ButtonLink>
          </div>
        </Container>
      </article>

      {related.length > 0 ? (
        <section className="bg-brand-gray/60 py-16">
          <Container>
            <h2 className="text-xl font-semibold text-brand-ink">{dict.common.relatedNews}</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <NewsCard key={item.id} article={item} locale={locale} readMoreLabel={dict.common.readMore} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
