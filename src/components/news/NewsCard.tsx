import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import type { Locale, ResolvedNewsArticle } from "@/types";
import { formatDate } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";

export function NewsCard({
  article,
  locale,
  readMoreLabel,
}: {
  article: ResolvedNewsArticle;
  locale: Locale;
  readMoreLabel: string;
}) {
  return (
    <Link
      href={`/${locale}/news/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-white transition-shadow duration-200 hover:shadow-[0_16px_40px_rgba(31,35,33,0.1)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-gray">
        <SafeImage
          src={article.coverImage}
          alt={article.title}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-brand-muted">
          <Calendar className="h-3.5 w-3.5" aria-hidden />
          {formatDate(article.date, locale)}
        </span>
        <h3 className="mt-2 text-base font-semibold leading-snug text-brand-ink">{article.title}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-brand-muted">{article.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
          {readMoreLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
