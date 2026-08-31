import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { LOCALES, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { categoryService } from "@/services/categoryService";
import { productService } from "@/services/productService";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SafeImage } from "@/components/ui/SafeImage";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProductCard } from "@/components/products/ProductCard";
import { InquiryForm } from "@/components/forms/InquiryForm";
import type { Locale } from "@/types";
import { products } from "@/data/products";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => products.map((product) => ({ locale, slug: product.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const product = productService.getProductBySlug(slug, locale);
  if (!product) return {};
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  const product = productService.getProductBySlug(slug, locale);
  if (!product) {
    notFound();
  }

  const category = categoryService.getCategoryBySlug(product.categorySlug, locale);
  const related = productService.getRelatedProducts(product, locale, 3);

  return (
    <>
      <Container className="py-6 sm:py-8">
        <Breadcrumb
          items={[
            { label: dict.common.breadcrumbHome, href: `/${locale}` },
            { label: dict.nav.products, href: `/${locale}/products` },
            ...(category
              ? [{ label: category.name, href: `/${locale}/products?category=${category.slug}` }]
              : []),
            { label: product.name },
          ]}
        />
      </Container>

      <section className="pb-16 sm:pb-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-brand-gray">
            <SafeImage
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>

          <div>
            {product.categoryName ? <Badge>{product.categoryName}</Badge> : null}
            {product.featured ? <Badge className="ml-2 bg-brand-green text-white">{dict.common.featured}</Badge> : null}

            <h1 className="mt-4 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight text-brand-ink">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">{product.description}</p>

            {product.specifications.length > 0 ? (
              <div className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-muted">
                  {dict.common.specifications}
                </h2>
                <dl className="mt-3 divide-y divide-brand-border rounded-lg border border-brand-border">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
                      <dt className="flex items-center gap-2 text-brand-muted">
                        <CheckCircle2 className="h-4 w-4 text-brand-green" aria-hidden />
                        {spec.label}
                      </dt>
                      <dd className="text-right font-medium text-brand-ink">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#inquiry" variant="primary">
                {dict.common.contactSales}
              </ButtonLink>
              <ButtonLink href="/products" variant="outline">
                {dict.common.backToProducts}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section className="bg-brand-gray/60 py-16">
          <Container>
            <h2 className="text-xl font-semibold text-brand-ink">{category?.name}</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} locale={locale} viewDetailsLabel={dict.common.viewDetails} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section id="inquiry" className="scroll-mt-24 py-16 sm:py-20">
        <Container className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-semibold text-brand-ink">{dict.common.contactSales}</h2>
          <p className="mt-2 text-brand-muted">{dict.form.inquiryAbout}: {product.name}</p>
          <div className="mt-8">
            <InquiryForm dict={dict} mode="product" productName={product.name} productSlug={product.slug} />
          </div>
        </Container>
      </section>
    </>
  );
}
