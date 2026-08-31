import { cn } from "@/lib/utils";

export function SectionHeading({
  label,
  heading,
  description,
  align = "left",
  className,
}: {
  label?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {label ? (
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-green">{label}</p>
      ) : null}
      <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight text-brand-ink">
        {heading}
      </h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-brand-muted">{description}</p> : null}
    </div>
  );
}
