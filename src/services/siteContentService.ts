import { aboutContent } from "@/data/aboutContent";
import { contactInfo } from "@/data/contactInfo";
import { heroSlides } from "@/data/heroSlides";
import { homeContent } from "@/data/homeContent";
import { siteSettings } from "@/data/siteSettings";
import type { AboutContent, ContactInfo, HeroSlide, HomeContent, SiteSettings } from "@/types";

/**
 * siteContentService — thin abstraction over structured content data.
 *
 * PHASE 1: reads local demo data modules.
 * PHASE 2: these functions will be replaced with database queries
 * (e.g. `select * from site_settings`) served through an Admin Panel.
 * The function signatures are designed to stay identical.
 */
export const siteContentService = {
  getSiteSettings(): SiteSettings {
    return siteSettings;
  },

  getHeroSlides(): HeroSlide[] {
    return heroSlides.filter((slide) => slide.active).sort((a, b) => a.order - b.order);
  },

  getHomeContent(): HomeContent {
    return homeContent;
  },

  getAboutContent(): AboutContent {
    return aboutContent;
  },

  getContactInfo(): ContactInfo {
    return contactInfo;
  },
};
