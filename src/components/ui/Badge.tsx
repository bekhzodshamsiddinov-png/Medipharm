import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-brand-green-light px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-green-dark",
        className,
      )}
    >
      {children}
    </span>
  );
}
