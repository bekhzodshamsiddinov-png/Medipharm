import { newsArticles } from "@/data/news";
import { t } from "@/lib/localized";
import type { Locale, NewsArticle, NewsQueryParams, PaginatedResult, ResolvedNewsArticle } from "@/types";

const DEFAULT_PAGE_SIZE = 6;

function resolve(article: NewsArticle, locale: Locale): ResolvedNewsArticle {
  return {
    id: article.id,
    slug: article.slug,
    date: article.date,
    coverImage: article.coverImage,
    title: t(article.title, locale),
    excerpt: t(article.excerpt, locale),
    content: article.content.map((paragraph) => t(paragraph, locale)),
  };
}

/**
 * newsService — abstraction over news/article content.
 * PHASE 2: swap internals for database queries; API stays the same.
 */
export const newsService = {
  getNews({ locale, page = 1, pageSize = DEFAULT_PAGE_SIZE }: NewsQueryParams): PaginatedResult<ResolvedNewsArticle> {
    const active = newsArticles
      .filter((article) => article.active)
      .sort((a, b) => (a.date < b.date ? 1 : -1));

    const total = active.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    const items = active.slice(start, start + pageSize).map((article) => resolve(article, locale));

    return { items, total, page: safePage, pageSize, totalPages };
  },

  getNewsBySlug(slug: string, locale: Locale): ResolvedNewsArticle | null {
    const found = newsArticles.find((article) => article.slug === slug && article.active);
    return found ? resolve(found, locale) : null;
  },

  getRelatedNews(excludeSlug: string, locale: Locale, limit = 3): ResolvedNewsArticle[] {
    return newsArticles
      .filter((article) => article.active && article.slug !== excludeSlug)
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .slice(0, limit)
      .map((article) => resolve(article, locale));
  },
};
