import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { ContactInfo, Locale, ResolvedCategory } from "@/types";
import type { Dictionary } from "@/i18n/dictionary";
import { t } from "@/lib/localized";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, InstagramIcon, TelegramIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";

export function Footer({
  locale,
  dict,
  categories,
  contactInfo,
  companyName,
  tagline,
}: {
  locale: Locale;
  dict: Dictionary;
  categories: ResolvedCategory[];
  contactInfo: ContactInfo;
  companyName: string;
  tagline: string;
}) {
  const withLocale = (path: string) => `/${locale}${path === "/" ? "" : path}`;
  const year = new Date().getFullYear();

  const socialLinks = [
    { key: "whatsapp", href: contactInfo.social.whatsapp, icon: WhatsAppIcon, label: "WhatsApp" },
    { key: "telegram", href: contactInfo.social.telegram, icon: TelegramIcon, label: "Telegram" },
    { key: "instagram", href: contactInfo.social.instagram, icon: InstagramIcon, label: "Instagram" },
    { key: "facebook", href: contactInfo.social.facebook, icon: FacebookIcon, label: "Facebook" },
  ].filter((item) => Boolean(item.href));

  return (
    <footer className="border-t border-brand-border bg-brand-ink text-white/80">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href={withLocale("/")} className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-green text-base font-bold text-white">
              M
            </span>
            <span className="text-lg font-bold text-white">{companyName}</span>
          </Link>
          <p className="mt-3 text-sm text-white/60">{tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">{dict.footer.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">{dict.footer.quickLinks}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href={withLocale("/")} className="text-white/60 transition-colors hover:text-brand-green">
                {dict.nav.home}
              </Link>
            </li>
            <li>
              <Link href={withLocale("/about")} className="text-white/60 transition-colors hover:text-brand-green">
                {dict.nav.about}
              </Link>
            </li>
            <li>
              <Link href={withLocale("/products")} className="text-white/60 transition-colors hover:text-brand-green">
                {dict.nav.products}
              </Link>
            </li>
            <li>
              <Link href={withLocale("/news")} className="text-white/60 transition-colors hover:text-brand-green">
                {dict.nav.news}
              </Link>
            </li>
            <li>
              <Link href={withLocale("/contact")} className="text-white/60 transition-colors hover:text-brand-green">
                {dict.nav.contact}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">{dict.footer.ourProducts}</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`${withLocale("/products")}?category=${category.slug}`}
                  className="text-white/60 transition-colors hover:text-brand-green"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">{dict.footer.contactUs}</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden />
              <span>{t(contactInfo.address, locale)}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand-green" aria-hidden />
              <a href={`tel:${contactInfo.phone}`} className="transition-colors hover:text-brand-green">
                {contactInfo.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-brand-green" aria-hidden />
              <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-brand-green">
                {contactInfo.email}
              </a>
            </li>
          </ul>

          {socialLinks.length > 0 ? (
            <div className="mt-5 flex items-center gap-3">
              {socialLinks.map(({ key, href, icon: Icon, label }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-brand-green hover:text-brand-green"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </Container>

      <div className="border-t border-white/10 py-5">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} {companyName}. {dict.footer.rights}
          </p>
        </Container>
      </div>
    </footer>
  );
}
