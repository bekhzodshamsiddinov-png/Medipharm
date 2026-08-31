import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { siteContentService } from "@/services/siteContentService";
import { t } from "@/lib/localized";
import { Container } from "@/components/ui/Container";
import { PageBanner } from "@/components/ui/PageBanner";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { MapBlock } from "@/components/contact/MapBlock";
import { FacebookIcon, InstagramIcon, TelegramIcon, WeChatIcon, WhatsAppIcon } from "@/components/ui/SocialIcons";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return { title: dict.contactPage.heading };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const contactInfo = siteContentService.getContactInfo();

  const socialLinks = [
    { key: "whatsapp", href: contactInfo.social.whatsapp, icon: WhatsAppIcon, label: "WhatsApp" },
    { key: "telegram", href: contactInfo.social.telegram, icon: TelegramIcon, label: "Telegram" },
    { key: "wechat", href: null, value: contactInfo.social.wechat, icon: WeChatIcon, label: "WeChat" },
    { key: "instagram", href: contactInfo.social.instagram, icon: InstagramIcon, label: "Instagram" },
    { key: "facebook", href: contactInfo.social.facebook, icon: FacebookIcon, label: "Facebook" },
  ].filter((item) => Boolean(item.href) || Boolean(item.value));

  return (
    <>
      <PageBanner
        heading={dict.contactPage.heading}
        description={dict.contactPage.intro}
        breadcrumb={[
          { label: dict.common.breadcrumbHome, href: `/${locale}` },
          { label: dict.contactPage.heading },
        ]}
      />

      <section className="py-12 sm:py-16 lg:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[380px_1fr]">
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-muted">
                {dict.contactPage.addressLabel}
              </h2>
              <p className="mt-2 flex items-start gap-2 text-brand-ink">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" aria-hidden />
                {t(contactInfo.address, locale)}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-muted">
                {dict.contactPage.phoneLabel}
              </h2>
              <a
                href={`tel:${contactInfo.phone}`}
                className="mt-2 flex items-center gap-2 text-brand-ink transition-colors hover:text-brand-green"
              >
                <Phone className="h-4 w-4 shrink-0 text-brand-green" aria-hidden />
                {contactInfo.phoneDisplay}
              </a>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-muted">
                {dict.contactPage.emailLabel}
              </h2>
              <a
                href={`mailto:${contactInfo.email}`}
                className="mt-2 flex items-center gap-2 text-brand-ink transition-colors hover:text-brand-green"
              >
                <Mail className="h-4 w-4 shrink-0 text-brand-green" aria-hidden />
                {contactInfo.email}
              </a>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-muted">
                {dict.contactPage.hoursLabel}
              </h2>
              <p className="mt-2 flex items-center gap-2 text-brand-ink">
                <Clock className="h-4 w-4 shrink-0 text-brand-green" aria-hidden />
                {t(contactInfo.businessHours, locale)}
              </p>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-muted">
                {dict.contactPage.socialLabel}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {socialLinks.map(({ key, href, icon: Icon, label }) => (
                  <a
                    key={key}
                    href={href ?? "#"}
                    target={href ? "_blank" : undefined}
                    rel={href ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-border text-brand-ink transition-colors hover:border-brand-green hover:text-brand-green"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="text-xl font-semibold text-brand-ink">{dict.contactPage.formHeading}</h2>
              <div className="mt-6">
                <InquiryForm dict={dict} mode="contact" />
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-muted">
                {dict.contactPage.mapLabel}
              </h2>
              <div className="mt-3">
                <MapBlock contactInfo={contactInfo} mapLabel={dict.contactPage.mapLabel} />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
