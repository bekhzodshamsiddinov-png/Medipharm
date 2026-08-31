import type { Locale, ResolvedProduct } from "@/types";
import { ProductCard } from "@/components/products/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";

export function ProductGrid({
  products,
  locale,
  viewDetailsLabel,
  emptyTitle,
  emptyBody,
}: {
  products: ResolvedProduct[];
  locale: Locale;
  viewDetailsLabel: string;
  emptyTitle: string;
  emptyBody: string;
}) {
  if (products.length === 0) {
    return <EmptyState title={emptyTitle} body={emptyBody} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} locale={locale} viewDetailsLabel={viewDetailsLabel} />
      ))}
    </div>
  );
}
