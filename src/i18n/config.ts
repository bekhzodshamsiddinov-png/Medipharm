import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/types";

export { LOCALES, DEFAULT_LOCALE };
export type { Locale };

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  uz: "O'zbekcha",
  ru: "Русский",
  zh: "中文",
};

export const LOCALE_SHORT_LABELS: Record<Locale, string> = {
  en: "EN",
  uz: "UZ",
  ru: "RU",
  zh: "中文",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Strip a leading /xx locale segment from a pathname, returning the rest. */
export function stripLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    return "/" + segments.slice(1).join("/");
  }
  return pathname || "/";
}

export function localizePathname(pathname: string, locale: Locale): string {
  const rest = stripLocaleFromPathname(pathname);
  const normalizedRest = rest === "/" ? "" : rest;
  return `/${locale}${normalizedRest}` || `/${locale}`;
}
