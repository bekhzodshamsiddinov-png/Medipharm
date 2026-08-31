import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Pagination({
  page,
  totalPages,
  buildHref,
  previousLabel,
  nextLabel,
}: {
  page: number;
  totalPages: number;
  buildHref: (page: number) => string;
  previousLabel: string;
  nextLabel: string;
}) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <Link
        href={buildHref(Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={cn(
          "flex h-10 items-center gap-1 rounded-md border border-brand-border px-3 text-sm font-medium text-brand-ink transition-colors hover:border-brand-green hover:text-brand-green",
          page === 1 && "pointer-events-none opacity-40",
        )}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden />
        {previousLabel}
      </Link>

      <ul className="flex items-center gap-1">
        {pages.map((p) => (
          <li key={p}>
            <Link
              href={buildHref(p)}
              aria-current={p === page ? "page" : undefined}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium transition-colors",
                p === page
                  ? "bg-brand-green text-white"
                  : "text-brand-ink hover:bg-brand-green-light hover:text-brand-green",
              )}
            >
              {p}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href={buildHref(Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={cn(
          "flex h-10 items-center gap-1 rounded-md border border-brand-border px-3 text-sm font-medium text-brand-ink transition-colors hover:border-brand-green hover:text-brand-green",
          page === totalPages && "pointer-events-none opacity-40",
        )}
      >
        {nextLabel}
        <ChevronRight className="h-4 w-4" aria-hidden />
      </Link>
    </nav>
  );
}
