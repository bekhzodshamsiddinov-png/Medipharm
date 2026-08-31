import { MapPin, ExternalLink } from "lucide-react";
import type { ContactInfo } from "@/types";

export function MapBlock({ contactInfo, mapLabel }: { contactInfo: ContactInfo; mapLabel: string }) {
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactInfo.mapQuery)}`;

  if (contactInfo.mapEmbedUrl) {
    return (
      <div className="overflow-hidden rounded-xl border border-brand-border">
        <iframe
          src={contactInfo.mapEmbedUrl}
          title={mapLabel}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full sm:h-96"
        />
      </div>
    );
  }

  return (
    <a
      href={externalMapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-80 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-brand-border bg-brand-gray/60 text-center transition-colors hover:border-brand-green sm:h-96"
    >
      <MapPin className="h-8 w-8 text-brand-green" aria-hidden />
      <p className="max-w-xs text-sm text-brand-muted">{contactInfo.mapQuery}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green">
        {mapLabel}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
      </span>
    </a>
  );
}
