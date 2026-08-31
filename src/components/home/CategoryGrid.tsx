import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { HomeContent, Locale, ResolvedCategory } from "@/types";
import { t } from "@/lib/localized";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SafeImage } from "@/components/ui/SafeImage";

export function CategoryGrid({
  categories,
  content,
  locale,
  viewProductsLabel,
}: {
  categories: ResolvedCategory[];
  content: HomeContent["categoriesSection"];
  locale: Locale;
  viewProductsLabel: string;
}) {
  return (
    <section className="bg-brand-gray/60 py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          label={t(content.label, locale)}
          heading={t(content.heading, locale)}
          description={t(content.description, locale)}
        />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/${locale}/products?category=${category.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-brand-border bg-white transition-shadow duration-200 hover:shadow-[0_16px_40px_rgba(31,35,33,0.1)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold text-brand-ink">{category.name}</h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-brand-muted">{category.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
                  {viewProductsLabel}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
