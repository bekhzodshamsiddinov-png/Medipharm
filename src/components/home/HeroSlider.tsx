"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide, Locale } from "@/types";
import { t } from "@/lib/localized";
import { cn, isSafeHref } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";
import { ButtonLink } from "@/components/ui/Button";

const AUTOPLAY_MS = 6000;

export function HeroSlider({
  slides,
  locale,
  slideLabel,
}: {
  slides: HeroSlide[];
  locale: Locale;
  slideLabel: string;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;

  const goTo = useCallback(
    (i: number) => {
      setIndex(((i % count) + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, count]);

  if (count === 0) return null;

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      delta > 0 ? prev() : next();
    }
    touchStartX.current = null;
  }

  return (
    <section
      className="relative h-[540px] w-full overflow-hidden bg-brand-ink sm:h-[580px] lg:h-[660px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label="MEDIPHARM highlights"
    >
      {slides.map((slide, i) => {
        const isActive = i === index;
        return (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-in-out",
              isActive ? "opacity-100 z-10" : "opacity-0 z-0",
            )}
            aria-hidden={!isActive}
          >
            <SafeImage
              src={slide.desktopImage}
              alt={t(slide.title, locale)}
              fill
              priority={i === 0}
              sizes="100vw"
              className="hidden object-cover sm:block"
            />
            <SafeImage
              src={slide.mobileImage}
              alt={t(slide.title, locale)}
              fill
              priority={i === 0}
              sizes="100vw"
              className="block object-cover sm:hidden"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />

            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1280px] items-center px-5 sm:px-6 lg:px-8">
              <div className="max-w-xl">
                <span className="sr-only">{`${slideLabel} ${i + 1}`}</span>
                <h1 className="animate-fade-up text-[clamp(1.9rem,4.2vw,3.25rem)] font-bold leading-tight text-white">
                  {t(slide.title, locale)}
                </h1>
                <p
                  className="mt-4 animate-fade-up text-base leading-relaxed text-white/85 sm:text-lg"
                  style={{ animationDelay: "80ms" }}
                >
                  {t(slide.description, locale)}
                </p>
                <div
                  className="mt-8 flex flex-wrap animate-fade-up items-center gap-3"
                  style={{ animationDelay: "160ms" }}
                >
                  {isSafeHref(slide.ctaHref) ? (
                    <ButtonLink href={slide.ctaHref} variant="primary">
                      {t(slide.ctaLabel, locale)}
                    </ButtonLink>
                  ) : null}
                  {slide.secondaryCtaHref && slide.secondaryCtaLabel ? (
                    <ButtonLink href={slide.secondaryCtaHref} variant="light">
                      {t(slide.secondaryCtaLabel, locale)}
                    </ButtonLink>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/35 sm:left-6 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/35 sm:right-6 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden />
          </button>

          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 sm:bottom-7">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${slideLabel} ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  i === index ? "w-8 bg-brand-green" : "w-2 bg-white/60 hover:bg-white/90",
                )}
              />
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
