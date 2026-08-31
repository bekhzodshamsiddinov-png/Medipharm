import type { ReactNode } from "react";
import { SearchX } from "lucide-react";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-brand-border bg-brand-gray/50 px-6 py-16 text-center">
      <SearchX className="h-10 w-10 text-brand-muted" aria-hidden />
      <h3 className="mt-4 text-lg font-semibold text-brand-ink">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-brand-muted">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
