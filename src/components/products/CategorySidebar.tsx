import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { Locale, ResolvedCategory } from "@/types";
import { cn } from "@/lib/utils";

function buildHref(locale: Locale, category: string | null, query: string) {
  const params = new URLSearchParams();
  if (category && category !== "all") params.set("category", category);
  if (query) params.set("q", query);
  const qs = params.toString();
  return `/${locale}/products${qs ? `?${qs}` : ""}`;
}

export function CategorySidebar({
  categories,
  activeCategory,
  query,
  locale,
  allLabel,
  filterLabel,
}: {
  categories: ResolvedCategory[];
  activeCategory: string | null;
  query: string;
  locale: Locale;
  allLabel: string;
  filterLabel: string;
}) {
  const items = [
    { slug: null as string | null, name: allLabel },
    ...categories.map((c) => ({ slug: c.slug, name: c.name })),
  ];

  const listClasses = (isActive: boolean) =>
    cn(
      "flex items-center rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
      isActive ? "bg-brand-green text-white" : "text-brand-ink hover:bg-brand-green-light hover:text-brand-green",
    );

  return (
    <>
      {/* Desktop sidebar */}
      <nav aria-label={filterLabel} className="hidden w-64 shrink-0 lg:block">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-muted">{filterLabel}</h2>
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive = item.slug === activeCategory;
            return (
              <li key={item.slug ?? "all"}>
                <Link href={buildHref(locale, item.slug, query)} className={listClasses(isActive)}>
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile / tablet accordion */}
      <details className="mb-6 rounded-lg border border-brand-border bg-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-brand-ink">
          {filterLabel}
          <ChevronDown className="h-4 w-4 text-brand-muted" aria-hidden />
        </summary>
        <ul className="space-y-1 border-t border-brand-border p-2">
          {items.map((item) => {
            const isActive = item.slug === activeCategory;
            return (
              <li key={item.slug ?? "all"}>
                <Link href={buildHref(locale, item.slug, query)} className={listClasses(isActive)}>
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </details>
    </>
  );
}
