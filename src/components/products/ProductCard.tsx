import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale, ResolvedProduct } from "@/types";
import { SafeImage } from "@/components/ui/SafeImage";

export function ProductCard({
  product,
  locale,
  viewDetailsLabel,
}: {
  product: ResolvedProduct;
  locale: Locale;
  viewDetailsLabel: string;
}) {
  return (
    <Link
      href={`/${locale}/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-white transition-shadow duration-200 hover:shadow-[0_16px_40px_rgba(31,35,33,0.1)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-gray">
        <SafeImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        {product.categoryName ? (
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-green">
            {product.categoryName}
          </span>
        ) : null}
        <h3 className="mt-1.5 text-base font-semibold text-brand-ink">{product.name}</h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-brand-muted">{product.shortDescription}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
          {viewDetailsLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
