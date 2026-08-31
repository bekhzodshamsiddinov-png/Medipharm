import { categoryService } from "@/services/categoryService";
import { products } from "@/data/products";
import { t } from "@/lib/localized";
import type { Locale, PaginatedResult, Product, ProductQueryParams, ResolvedProduct } from "@/types";

const DEFAULT_PAGE_SIZE = 12;

function resolve(product: Product, locale: Locale): ResolvedProduct {
  const category = categoryService.getRawCategoryById(product.categoryId);
  return {
    id: product.id,
    slug: product.slug,
    categoryId: product.categoryId,
    categorySlug: category?.slug ?? "",
    categoryName: category ? t(category.name, locale) : "",
    featured: product.featured,
    image: product.image,
    gallery: product.gallery ?? [product.image],
    sku: product.sku,
    name: t(product.name, locale),
    shortDescription: t(product.shortDescription, locale),
    description: t(product.description, locale),
    specifications: (product.specifications ?? []).map((spec) => ({
      label: t(spec.label, locale),
      value: t(spec.value, locale),
    })),
  };
}

function matchesQuery(product: Product, locale: Locale, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const category = categoryService.getRawCategoryById(product.categoryId);
  const haystacks = [
    t(product.name, locale),
    t(product.shortDescription, locale),
    t(product.description, locale),
    category ? t(category.name, locale) : "",
    product.sku ?? "",
  ];
  return haystacks.some((value) => value.toLowerCase().includes(needle));
}

/**
 * productService — abstraction over product catalog data.
 * PHASE 2: replace internals with database queries (search, filter and
 * pagination pushed to SQL); the function signatures below are designed to
 * remain stable so UI components require no changes.
 */
export const productService = {
  getProducts({
    locale,
    category,
    query = "",
    page = 1,
    pageSize = DEFAULT_PAGE_SIZE,
  }: ProductQueryParams): PaginatedResult<ResolvedProduct> {
    let filtered = products.filter((product) => product.active);

    if (category && category !== "all") {
      filtered = filtered.filter((product) => {
        const cat = categoryService.getRawCategoryById(product.categoryId);
        return cat?.slug === category;
      });
    }

    if (query.trim()) {
      filtered = filtered.filter((product) => matchesQuery(product, locale, query));
    }

    filtered = [...filtered].sort((a, b) => a.order - b.order);

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;
    const items = filtered.slice(start, start + pageSize).map((product) => resolve(product, locale));

    return { items, total, page: safePage, pageSize, totalPages };
  },

  getProductBySlug(slug: string, locale: Locale): ResolvedProduct | null {
    const found = products.find((product) => product.slug === slug && product.active);
    return found ? resolve(found, locale) : null;
  },

  getFeaturedProducts(locale: Locale, limit = 6): ResolvedProduct[] {
    return products
      .filter((product) => product.active && product.featured)
      .sort((a, b) => a.order - b.order)
      .slice(0, limit)
      .map((product) => resolve(product, locale));
  },

  getRelatedProducts(product: ResolvedProduct, locale: Locale, limit = 3): ResolvedProduct[] {
    return products
      .filter((p) => p.active && p.categoryId === product.categoryId && p.slug !== product.slug)
      .sort((a, b) => a.order - b.order)
      .slice(0, limit)
      .map((p) => resolve(p, locale));
  },
};
