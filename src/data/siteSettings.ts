import type { SiteSettings } from "@/types";

/**
 * Global brand / site settings. In Phase 2 this record will be editable from
 * the Admin Panel "Branding" screen (logo, favicon, company name, tagline).
 */
export const siteSettings: SiteSettings = {
  companyName: "MEDIPHARM",
  companyShortName: "MEDIPHARM",
  logoText: "MEDIPHARM",
  tagline: {
    en: "Reliable Medical Solutions for Global Healthcare",
    uz: "Global sog'liqni saqlash uchun ishonchli tibbiy yechimlar",
    ru: "Надёжные медицинские решения для здравоохранения мира",
    zh: "值得信赖的全球医疗解决方案",
  },
  logoUrl: null,
  logoAltUrl: null,
  faviconUrl: null,
};
