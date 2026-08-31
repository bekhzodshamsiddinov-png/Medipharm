"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass } from "lucide-react";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  const pathname = usePathname();
  const segment = pathname.split("/").filter(Boolean)[0];
  const locale = isLocale(segment) ? segment : DEFAULT_LOCALE;
  const dict = getDictionary(locale);

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-green-light text-brand-green">
        <Compass className="h-8 w-8" aria-hidden />
      </div>
      <h1 className="mt-6 text-3xl font-semibold text-brand-ink">{dict.common.pageNotFoundTitle}</h1>
      <p className="mt-3 max-w-md text-brand-muted">{dict.common.pageNotFoundBody}</p>
      <ButtonLink href={`/${locale}`} className="mt-8">
        {dict.common.goHome}
      </ButtonLink>
    </Container>
  );
}
