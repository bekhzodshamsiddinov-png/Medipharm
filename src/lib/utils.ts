type ClassValue = string | number | null | undefined | false | Record<string, boolean>;

/** Minimal className combiner — avoids pulling in an extra dependency. */
export function cn(...values: ClassValue[]): string {
  const classes: string[] = [];
  for (const value of values) {
    if (!value) continue;
    if (typeof value === "string" || typeof value === "number") {
      classes.push(String(value));
    } else {
      for (const key in value) {
        if (value[key]) classes.push(key);
      }
    }
  }
  return classes.join(" ");
}

export function formatDate(iso: string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, { year: "numeric", month: "long", day: "numeric" }).format(
      new Date(iso),
    );
  } catch {
    return iso;
  }
}

/** Ensures external/user-influenced URLs are safe to render as href values. */
export function isSafeHref(href: string): boolean {
  if (!href) return false;
  return (
    href.startsWith("/") ||
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("https://") ||
    href.startsWith("http://")
  );
}
