import type { ContactInfo } from "@/types";

/**
 * Central contact / social configuration. All contact touch-points across
 * the site (header, footer, contact page) read from this single source so
 * the Admin Panel only needs one settings screen to update every mention.
 */
export const contactInfo: ContactInfo = {
  address: {
    en: "Building 4, Tashkent Pharmaceutical Industrial Zone, Tashkent, Uzbekistan",
    uz: "4-bino, Toshkent farmatsevtika sanoat zonasi, Toshkent, O'zbekiston",
    ru: "Здание 4, Ташкентская фармацевтическая промышленная зона, Ташкент, Узбекистан",
    zh: "乌兹别克斯坦塔什干,塔什干制药工业园区 4 号楼",
  },
  phone: "+998712001122",
  phoneDisplay: "+998 71 200 11 22",
  email: "sales@medipharm-global.com",
  businessHours: {
    en: "Monday – Saturday, 09:00 – 18:00 (GMT+5)",
    uz: "Dushanba – Shanba, 09:00 – 18:00 (GMT+5)",
    ru: "Понедельник – суббота, 09:00 – 18:00 (GMT+5)",
    zh: "周一至周六 09:00–18:00(GMT+5)",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=Tashkent%2C+Uzbekistan&output=embed",
  mapQuery: "Tashkent, Uzbekistan",
  social: {
    whatsapp: "https://wa.me/998712001122",
    telegram: "https://t.me/medipharm_global",
    wechat: "medipharm_global",
    instagram: "https://instagram.com/medipharm.global",
    facebook: "https://facebook.com/medipharm.global",
  },
};
