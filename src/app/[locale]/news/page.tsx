import type { Metadata } from "next";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { newsService } from "@/services/newsService";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { Pagination } from "@/components/ui/Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { NewsCard } from "@/components/news/NewsCard";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return { title: dict.newsPage.heading };
}

export default async function NewsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const sp = await searchParams;
  const dict = getDictionary(locale);
  const page = Number.parseInt(sp.page ?? "1", 10) || 1;

  const result = newsService.getNews({ locale, page, pageSize: 6 });

  return (
    <>
      <PageBanner
        heading={dict.newsPage.heading}
        description={dict.newsPage.intro}
        breadcrumb={[
          { label: dict.common.breadcrumbHome, href: `/${locale}` },
          { label: dict.newsPage.heading },
        ]}
      />

      <section className="py-12 sm:py-16">
        <Container>
          {result.items.length === 0 ? (
            <EmptyState title={dict.common.noResultsTitle} body={dict.common.noResultsBody} />
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {result.items.map((article) => (
                <NewsCard key={article.id} article={article} locale={locale} readMoreLabel={dict.common.readMore} />
              ))}
            </div>
          )}

          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            buildHref={(p) => `/${locale}/news${p > 1 ? `?page=${p}` : ""}`}
            previousLabel={dict.common.previous}
            nextLabel={dict.common.next}
          />
        </Container>
      </section>
    </>
  );
}
