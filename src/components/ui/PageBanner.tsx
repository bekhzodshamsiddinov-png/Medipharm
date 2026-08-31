import { Container } from "@/components/ui/Container";
import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";

export function PageBanner({
  heading,
  description,
  breadcrumb,
}: {
  heading: string;
  description?: string;
  breadcrumb: BreadcrumbItem[];
}) {
  return (
    <section className="border-b border-brand-border bg-brand-green-light">
      <Container className="py-10 sm:py-12">
        <Breadcrumb items={breadcrumb} />
        <h1 className="mt-3 text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-tight text-brand-ink">
          {heading}
        </h1>
        {description ? <p className="mt-3 max-w-2xl text-brand-muted">{description}</p> : null}
      </Container>
    </section>
  );
}
