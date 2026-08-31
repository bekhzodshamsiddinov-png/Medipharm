"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search, X } from "lucide-react";

export function ProductSearchForm({
  placeholder,
  clearLabel,
  searchLabel,
}: {
  placeholder: string;
  clearLabel: string;
  searchLabel: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("q") ?? "");

  function navigate(nextQuery: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    } else {
      params.delete("q");
    }
    params.delete("page");
    const qs = params.toString();
    router.push(`${pathname}${qs ? `?${qs}` : ""}`);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    navigate(value);
  }

  function onClear() {
    setValue("");
    navigate("");
  }

  return (
    <form onSubmit={onSubmit} role="search" className="flex w-full items-center gap-2">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-muted" aria-hidden />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label={searchLabel}
          className="h-11 w-full rounded-md border border-brand-border bg-white pl-10 pr-9 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-green"
        />
        {value ? (
          <button
            type="button"
            onClick={onClear}
            aria-label={clearLabel}
            className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-brand-muted hover:bg-brand-gray hover:text-brand-ink"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        ) : null}
      </div>
      <button
        type="submit"
        className="h-11 shrink-0 rounded-md bg-brand-green px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-green-dark"
      >
        {searchLabel}
      </button>
    </form>
  );
}
