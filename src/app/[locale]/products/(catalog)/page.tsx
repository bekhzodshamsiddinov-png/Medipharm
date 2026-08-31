import type { Metadata } from "next";
import { Suspense } from "react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { categoryService } from "@/services/categoryService";
import { productService } from "@/services/productService";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { Pagination } from "@/components/ui/Pagination";
import { CategorySidebar } from "@/components/products/CategorySidebar";
import { ProductSearchForm } from "@/components/products/ProductSearchForm";
import { ProductGrid } from "@/components/products/ProductGrid";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return { title: dict.productsPage.heading };
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const sp = await searchParams;
  const dict = getDictionary(locale);

  const category = sp.category && sp.category !== "all" ? sp.category : null;
  const query = sp.q ?? "";
  const page = Number.parseInt(sp.page ?? "1", 10) || 1;

  const categories = categoryService.getCategories(locale);
  const result = productService.getProducts({
    locale,
    category: category ?? undefined,
    query,
    page,
    pageSize: 12,
  });

  function buildHref(targetPage: number) {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (query) params.set("q", query);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return `/${locale}/products${qs ? `?${qs}` : ""}`;
  }

  return (
    <>
      <PageBanner
        heading={dict.productsPage.heading}
        description={dict.productsPage.intro}
        breadcrumb={[
          { label: dict.common.breadcrumbHome, href: `/${locale}` },
          { label: dict.productsPage.heading },
        ]}
      />

      <section className="py-12 sm:py-16">
        <Container className="flex flex-col gap-8 lg:flex-row lg:gap-10">
          <CategorySidebar
            categories={categories}
            activeCategory={category}
            query={query}
            locale={locale}
            allLabel={dict.common.allProducts}
            filterLabel={dict.productsPage.filterLabel}
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Suspense fallback={<div className="h-11 w-full max-w-md rounded-md bg-brand-gray" />}>
                <ProductSearchForm
                  placeholder={dict.common.searchPlaceholder}
                  clearLabel={dict.common.clear}
                  searchLabel={dict.common.search}
                />
              </Suspense>
            </div>

            <p className="mt-4 text-sm text-brand-muted">
              {result.total} {dict.productsPage.resultsCount}
            </p>

            <div className="mt-6">
              <ProductGrid
                products={result.items}
                locale={locale}
                viewDetailsLabel={dict.common.viewDetails}
                emptyTitle={dict.common.noResultsTitle}
                emptyBody={dict.common.noResultsBody}
              />
            </div>

            <Pagination
              page={result.page}
              totalPages={result.totalPages}
              buildHref={buildHref}
              previousLabel={dict.common.previous}
              nextLabel={dict.common.next}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
