import type { HomeContent, Locale, ResolvedProduct } from "@/types";
import { t } from "@/lib/localized";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts({
  products,
  content,
  locale,
  viewDetailsLabel,
}: {
  products: ResolvedProduct[];
  content: HomeContent["featuredSection"];
  locale: Locale;
  viewDetailsLabel: string;
}) {
  if (products.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            label={t(content.label, locale)}
            heading={t(content.heading, locale)}
            description={t(content.description, locale)}
          />
          <ButtonLink href="/products" variant="outline" className="shrink-0">
            {t(content.ctaLabel, locale)}
          </ButtonLink>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} viewDetailsLabel={viewDetailsLabel} />
          ))}
        </div>
      </Container>
    </section>
  );
}
