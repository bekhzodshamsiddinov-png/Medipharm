import { categories } from "@/data/categories";
import { t } from "@/lib/localized";
import type { Category, Locale, ResolvedCategory } from "@/types";

function resolve(category: Category, locale: Locale): ResolvedCategory {
  return {
    id: category.id,
    slug: category.slug,
    image: category.image,
    name: t(category.name, locale),
    description: t(category.description, locale),
  };
}

/**
 * categoryService — abstraction over product category data.
 * PHASE 2: replace internals with database queries; keep the same API.
 */
export const categoryService = {
  getCategories(locale: Locale): ResolvedCategory[] {
    return categories
      .filter((category) => category.active)
      .sort((a, b) => a.order - b.order)
      .map((category) => resolve(category, locale));
  },

  getCategoryBySlug(slug: string, locale: Locale): ResolvedCategory | null {
    const found = categories.find((category) => category.slug === slug && category.active);
    return found ? resolve(found, locale) : null;
  },

  getRawCategoryBySlug(slug: string): Category | null {
    return categories.find((category) => category.slug === slug) ?? null;
  },

  getRawCategoryById(id: string): Category | null {
    return categories.find((category) => category.id === id) ?? null;
  },
};
