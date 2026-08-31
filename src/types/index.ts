// ============================================================================
// MEDIPHARM — Core Frontend Types
// ----------------------------------------------------------------------------
// These types define the CMS-ready content contracts. In Phase 2 these same
// shapes will be produced by database queries / an Admin Panel instead of
// local demo data. UI components are built against these types only, so the
// presentation layer never needs to change when the data source changes.
// ============================================================================

export const LOCALES = ["en", "uz", "ru", "zh"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** A piece of text translated into all supported languages. */
export type LocalizedText = Record<Locale, string>;

export interface SeoMeta {
  title: LocalizedText;
  description: LocalizedText;
}

export interface SiteSettings {
  companyName: string;
  companyShortName: string;
  logoText: string;
  tagline: LocalizedText;
  logoUrl: string | null;
  logoAltUrl: string | null;
  faviconUrl: string | null;
}

export interface HeroSlide {
  id: string;
  order: number;
  active: boolean;
  desktopImage: string;
  mobileImage: string;
  title: LocalizedText;
  description: LocalizedText;
  ctaLabel: LocalizedText;
  ctaHref: string;
  secondaryCtaLabel?: LocalizedText;
  secondaryCtaHref?: string;
}

export interface AboutContent {
  label: LocalizedText;
  heading: LocalizedText;
  description: LocalizedText[];
  missionHeading: LocalizedText;
  mission: LocalizedText;
  image: string;
  ctaLabel: LocalizedText;
}

export interface HomeContent {
  aboutPreview: {
    label: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
    ctaLabel: LocalizedText;
    image: string;
  };
  categoriesSection: {
    label: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
  };
  featuredSection: {
    label: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
    ctaLabel: LocalizedText;
  };
  newsSection: {
    label: LocalizedText;
    heading: LocalizedText;
    description: LocalizedText;
    ctaLabel: LocalizedText;
  };
  contactCta: {
    heading: LocalizedText;
    description: LocalizedText;
    ctaLabel: LocalizedText;
  };
}

export interface Category {
  id: string;
  slug: string;
  order: number;
  active: boolean;
  image: string;
  name: LocalizedText;
  description: LocalizedText;
}

export interface Product {
  id: string;
  slug: string;
  categoryId: string;
  order: number;
  active: boolean;
  featured: boolean;
  image: string;
  gallery?: string[];
  sku?: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  specifications?: { label: LocalizedText; value: LocalizedText }[];
}

/** Resolved (single-language) view model handed to UI components. */
export interface ResolvedProduct {
  id: string;
  slug: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  featured: boolean;
  image: string;
  gallery: string[];
  sku?: string;
  name: string;
  shortDescription: string;
  description: string;
  specifications: { label: string; value: string }[];
}

export interface ResolvedCategory {
  id: string;
  slug: string;
  image: string;
  name: string;
  description: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  order: number;
  active: boolean;
  date: string; // ISO date
  coverImage: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
}

export interface ResolvedNewsArticle {
  id: string;
  slug: string;
  date: string;
  coverImage: string;
  title: string;
  excerpt: string;
  content: string[];
}

export interface SocialLinks {
  whatsapp?: string;
  telegram?: string;
  wechat?: string;
  instagram?: string;
  facebook?: string;
}

export interface ContactInfo {
  address: LocalizedText;
  phone: string;
  phoneDisplay: string;
  email: string;
  businessHours: LocalizedText;
  mapEmbedUrl: string | null;
  mapQuery: string;
  social: SocialLinks;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ProductQueryParams {
  locale: Locale;
  category?: string;
  query?: string;
  page?: number;
  pageSize?: number;
}

export interface NewsQueryParams {
  locale: Locale;
  page?: number;
  pageSize?: number;
}

/** Payload submitted from the product inquiry form. */
export interface InquiryPayload {
  productName?: string;
  productSlug?: string;
  company: string;
  country: string;
  phone: string;
  whatsapp?: string;
  email: string;
  message: string;
}

/** Payload submitted from the general contact form. */
export interface ContactPayload {
  company: string;
  country: string;
  phone: string;
  whatsapp?: string;
  email: string;
  message: string;
}

export interface SubmitResult {
  success: boolean;
  message: string;
}

export interface StoredSubmission<T> {
  id: string;
  submittedAt: string;
  type: "inquiry" | "contact";
  payload: T;
}
