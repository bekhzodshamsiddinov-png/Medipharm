import { Container } from "@/components/ui/Container";
import { ProductGridSkeleton } from "@/components/products/ProductGridSkeleton";

export default function ProductsLoading() {
  return (
    <section className="py-12 sm:py-16">
      <Container className="flex flex-col gap-8 lg:flex-row lg:gap-10">
        <div className="hidden w-64 shrink-0 animate-pulse lg:block">
          <div className="h-4 w-24 rounded bg-brand-gray" />
          <div className="mt-4 space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="h-9 rounded bg-brand-gray" />
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="h-11 w-full max-w-md animate-pulse rounded-md bg-brand-gray" />
          <div className="mt-6">
            <ProductGridSkeleton />
          </div>
        </div>
      </Container>
    </section>
  );
}
