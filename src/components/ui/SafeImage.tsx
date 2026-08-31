"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { ImageOff } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Wraps next/image with graceful fallback UI if the source fails to load —
 * ensures we never render a broken-image icon anywhere on the site.
 */
export function SafeImage({ className, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !props.src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-brand-gray text-brand-muted",
          className,
        )}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-8 w-8" aria-hidden />
      </div>
    );
  }

  return (
    <Image
      className={className}
      alt={alt}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
