import type { Locale } from "@/types";
import type { Dictionary } from "./dictionary";
import en from "./dictionaries/en";
import ru from "./dictionaries/ru";
import uz from "./dictionaries/uz";
import zh from "./dictionaries/zh";

const dictionaries: Record<Locale, Dictionary> = { en, ru, uz, zh };

/**
 * Returns the UI dictionary for a locale.
 * Synchronous today (local objects); in Phase 2 this could be swapped for an
 * async call to a `translations` table cache without changing call sites
 * other than adding `await`.
 */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}

export type { Dictionary };
