"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Locale, ResolvedCategory } from "@/types";
import type { Dictionary } from "@/i18n/dictionary";
import { stripLocaleFromPathname } from "@/i18n/config";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
  categories: ResolvedCategory[];
  companyName: string;
}

export function Header({ locale, dict, categories, companyName }: HeaderProps) {
  const pathname = usePathname();
  const relativePath = stripLocaleFromPathname(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);

  // Reset mobile menu state when the route changes (adjusting state during
  // render avoids the extra render pass that a useEffect-based reset causes).
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
    setMobileProductsOpen(false);
  }

  const withLocale = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  const navLinks = [
    { href: "/", label: dict.nav.home, match: relativePath === "/" },
    { href: "/about", label: dict.nav.about, match: relativePath.startsWith("/about") },
    { href: "/news", label: dict.nav.news, match: relativePath.startsWith("/news") },
    { href: "/contact", label: dict.nav.contact, match: relativePath.startsWith("/contact") },
  ];

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const productsActive = relativePath.startsWith("/products");

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b border-transparent bg-white/95 backdrop-blur transition-shadow duration-200",
        scrolled && "border-brand-border shadow-[0_2px_16px_rgba(31,35,33,0.06)]",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between px-5 sm:px-6 lg:h-22 lg:px-8">
        <Link href={withLocale("/")} className="flex items-center gap-2 shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-green text-lg font-bold text-white">
            M
          </span>
          <span className="text-xl font-bold tracking-tight text-brand-ink">{companyName}</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <Link
            href={withLocale("/")}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium transition-colors hover:text-brand-green",
              navLinks[0].match ? "text-brand-green" : "text-brand-ink",
            )}
          >
            {dict.nav.home}
          </Link>
          <Link
            href={withLocale("/about")}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium transition-colors hover:text-brand-green",
              navLinks[1].match ? "text-brand-green" : "text-brand-ink",
            )}
          >
            {dict.nav.about}
          </Link>

          <div className="group relative">
            <Link
              href={withLocale("/products")}
              className={cn(
                "flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium transition-colors hover:text-brand-green",
                productsActive ? "text-brand-green" : "text-brand-ink",
              )}
            >
              {dict.nav.products}
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" aria-hidden />
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-1 rounded-md border border-brand-border bg-white py-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <Link
                href={withLocale("/products")}
                className="block px-4 py-2 text-sm font-medium text-brand-ink transition-colors hover:bg-brand-green hover:text-white"
              >
                {dict.common.allProducts}
              </Link>
              <div className="my-1 h-px bg-brand-border" />
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`${withLocale("/products")}?category=${category.slug}`}
                  className="block px-4 py-2 text-sm text-brand-ink transition-colors hover:bg-brand-green hover:text-white"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href={withLocale("/news")}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium transition-colors hover:text-brand-green",
              navLinks[2].match ? "text-brand-green" : "text-brand-ink",
            )}
          >
            {dict.nav.news}
          </Link>
          <Link
            href={withLocale("/contact")}
            className={cn(
              "rounded-md px-4 py-2 text-sm font-medium transition-colors hover:text-brand-green",
              navLinks[3].match ? "text-brand-green" : "text-brand-ink",
            )}
          >
            {dict.nav.contact}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} />
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md text-brand-ink lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-x-0 top-20 z-30 h-[calc(100dvh-5rem)] overflow-y-auto bg-white transition-transform duration-200 lg:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full pointer-events-none",
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-6" aria-label="Mobile">
          <Link href={withLocale("/")} className="rounded-md px-3 py-3 text-base font-medium text-brand-ink hover:bg-brand-green-light">
            {dict.nav.home}
          </Link>
          <Link href={withLocale("/about")} className="rounded-md px-3 py-3 text-base font-medium text-brand-ink hover:bg-brand-green-light">
            {dict.nav.about}
          </Link>

          <button
            type="button"
            className="flex items-center justify-between rounded-md px-3 py-3 text-base font-medium text-brand-ink hover:bg-brand-green-light"
            onClick={() => setMobileProductsOpen((v) => !v)}
            aria-expanded={mobileProductsOpen}
          >
            {dict.nav.products}
            <ChevronDown className={cn("h-4 w-4 transition-transform", mobileProductsOpen && "rotate-180")} aria-hidden />
          </button>
          {mobileProductsOpen ? (
            <div className="ml-3 flex flex-col gap-1 border-l border-brand-border pl-3">
              <Link href={withLocale("/products")} className="rounded-md px-3 py-2 text-sm font-medium text-brand-ink hover:bg-brand-green-light">
                {dict.common.allProducts}
              </Link>
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`${withLocale("/products")}?category=${category.slug}`}
                  className="rounded-md px-3 py-2 text-sm text-brand-muted hover:bg-brand-green-light hover:text-brand-ink"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          ) : null}

          <Link href={withLocale("/news")} className="rounded-md px-3 py-3 text-base font-medium text-brand-ink hover:bg-brand-green-light">
            {dict.nav.news}
          </Link>
          <Link href={withLocale("/contact")} className="rounded-md px-3 py-3 text-base font-medium text-brand-ink hover:bg-brand-green-light">
            {dict.nav.contact}
          </Link>
        </nav>
        <div className="border-t border-brand-border px-5 py-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-brand-muted">
            {dict.nav.languageLabel}
          </p>
          <LanguageSwitcher locale={locale} variant="mobile" />
        </div>
      </div>
    </header>
  );
}
