"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Globe } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { LOCALES, LOCALE_LABELS, LOCALE_SHORT_LABELS, localizePathname } from "@/i18n/config";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ locale, variant = "desktop" }: { locale: Locale; variant?: "desktop" | "mobile" }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const query = searchParams.toString();

  function hrefFor(target: Locale) {
    const base = localizePathname(pathname, target);
    return query ? `${base}?${query}` : base;
  }

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  if (variant === "mobile") {
    return (
      <div className="grid grid-cols-4 gap-2">
        {LOCALES.map((loc) => (
          <Link
            key={loc}
            href={hrefFor(loc)}
            className={cn(
              "rounded-md border px-2 py-2 text-center text-sm font-medium transition-colors",
              loc === locale
                ? "border-brand-green bg-brand-green text-white"
                : "border-brand-border text-brand-ink hover:border-brand-green hover:text-brand-green",
            )}
          >
            {LOCALE_SHORT_LABELS[loc]}
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-1.5 rounded-md border border-brand-border px-3 py-2 text-sm font-medium text-brand-ink transition-colors hover:border-brand-green hover:text-brand-green"
      >
        <Globe className="h-4 w-4" aria-hidden />
        {LOCALE_SHORT_LABELS[locale]}
      </button>
      {open ? (
        <ul
          role="menu"
          className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-md border border-brand-border bg-white py-1 shadow-lg"
        >
          {LOCALES.map((loc) => (
            <li key={loc} role="none">
              <Link
                role="menuitem"
                href={hrefFor(loc)}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-2 text-sm transition-colors",
                  loc === locale ? "bg-brand-green text-white" : "text-brand-ink hover:bg-brand-green hover:text-white",
                )}
              >
                {LOCALE_LABELS[loc]}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
