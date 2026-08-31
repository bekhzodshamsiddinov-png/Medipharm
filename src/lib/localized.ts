import { DEFAULT_LOCALE, type Locale, type LocalizedText } from "@/types";

/** Resolve a LocalizedText record to a plain string for the given locale. */
export function t(text: LocalizedText, locale: Locale): string {
  return text[locale] ?? text[DEFAULT_LOCALE] ?? "";
}
