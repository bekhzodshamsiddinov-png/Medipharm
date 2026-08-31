import type { HeroSlide } from "@/types";

/**
 * Home page hero slider content. Each slide is an independently editable
 * record (image, mobile image, copy, CTA, order, active state) — matching
 * what the future Admin Panel "Hero Slides" module will manage.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "hero-corporate",
    order: 1,
    active: true,
    desktopImage:
      "https://images.pexels.com/photos/37889383/pexels-photo-37889383.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1800",
    mobileImage:
      "https://images.pexels.com/photos/37889383/pexels-photo-37889383.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800",
    title: {
      en: "Reliable Medical Solutions for Global Healthcare",
      uz: "Global sog'liqni saqlash tizimi uchun ishonchli tibbiy yechimlar",
      ru: "Надёжные медицинские решения для здравоохранения мира",
      zh: "值得信赖的全球医疗解决方案",
    },
    description: {
      en: "MEDIPHARM manufactures professional disposable medical products designed for safety, reliability and international healthcare markets.",
      uz: "MEDIPHARM xavfsizlik, ishonchlilik va xalqaro sog'liqni saqlash bozorlari uchun mo'ljallangan professional bir martalik tibbiy mahsulotlarni ishlab chiqaradi.",
      ru: "MEDIPHARM производит профессиональные одноразовые медицинские изделия, разработанные для безопасности и надёжности на международных рынках здравоохранения.",
      zh: "MEDIPHARM 专业生产一次性医疗产品,专为安全性、可靠性及国际医疗市场而设计。",
    },
    ctaLabel: {
      en: "Explore Products",
      uz: "Mahsulotlarni ko'rish",
      ru: "Смотреть продукцию",
      zh: "探索产品",
    },
    ctaHref: "/products",
    secondaryCtaLabel: {
      en: "Contact Sales",
      uz: "Savdo bo'limi bilan bog'lanish",
      ru: "Связаться с отделом продаж",
      zh: "联系销售部",
    },
    secondaryCtaHref: "/contact",
  },
  {
    id: "hero-syringes",
    order: 2,
    active: true,
    desktopImage:
      "https://images.pexels.com/photos/7722558/pexels-photo-7722558.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1800",
    mobileImage:
      "https://images.pexels.com/photos/7722558/pexels-photo-7722558.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800",
    title: {
      en: "Disposable Sterile Syringes",
      uz: "Bir martalik steril shprislar",
      ru: "Одноразовые стерильные шприцы",
      zh: "一次性无菌注射器",
    },
    description: {
      en: "Precision-manufactured syringes from 1ml to 50ml, produced under strict sterility and quality control standards.",
      uz: "1ml dan 50ml gacha bo'lgan, qat'iy sterillik va sifat nazorati standartlariga muvofiq ishlab chiqarilgan aniq shprislar.",
      ru: "Точно изготовленные шприцы объёмом от 1 до 50 мл, произведённые с соблюдением строгих стандартов стерильности и контроля качества.",
      zh: "1ml 至 50ml 精密注射器,在严格的无菌与质量控制标准下生产。",
    },
    ctaLabel: {
      en: "View Syringes",
      uz: "Shprislarni ko'rish",
      ru: "Смотреть шприцы",
      zh: "查看注射器",
    },
    ctaHref: "/products?category=disposable-syringes",
  },
  {
    id: "hero-infusion",
    order: 3,
    active: true,
    desktopImage:
      "https://images.pexels.com/photos/33216690/pexels-photo-33216690.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1800",
    mobileImage:
      "https://images.pexels.com/photos/33216690/pexels-photo-33216690.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800",
    title: {
      en: "Advanced Infusion Sets",
      uz: "Zamonaviy infuzion tizimlar",
      ru: "Современные инфузионные системы",
      zh: "先进的输液器",
    },
    description: {
      en: "Safe and reliable infusion sets engineered for accurate flow control in clinical and hospital environments.",
      uz: "Klinik va shifoxona sharoitlarida aniq oqim nazorati uchun mo'ljallangan xavfsiz va ishonchli infuzion tizimlar.",
      ru: "Безопасные и надёжные инфузионные системы, разработанные для точного контроля потока в клинических условиях.",
      zh: "安全可靠的输液器,专为医院与临床环境中的精准流量控制而设计。",
    },
    ctaLabel: {
      en: "View Infusion Sets",
      uz: "Infuzion tizimlarni ko'rish",
      ru: "Смотреть инфузионные системы",
      zh: "查看输液器",
    },
    ctaHref: "/products?category=infusion-sets",
  },
  {
    id: "hero-partnership",
    order: 4,
    active: true,
    desktopImage:
      "https://images.pexels.com/photos/6950017/pexels-photo-6950017.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1800",
    mobileImage:
      "https://images.pexels.com/photos/6950017/pexels-photo-6950017.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=800",
    title: {
      en: "A Trusted Partner for Global Healthcare",
      uz: "Global sog'liqni saqlash uchun ishonchli hamkor",
      ru: "Надёжный партнёр для здравоохранения мира",
      zh: "值得信赖的全球医疗合作伙伴",
    },
    description: {
      en: "We work with distributors and healthcare providers across the world to deliver quality medical consumables at scale.",
      uz: "Biz dunyo bo'ylab distribyutorlar va sog'liqni saqlash muassasalari bilan hamkorlik qilib, sifatli tibbiy sarf materiallarini yetkazib beramiz.",
      ru: "Мы сотрудничаем с дистрибьюторами и медицинскими учреждениями по всему миру, поставляя качественные медицинские расходные материалы.",
      zh: "我们与全球各地的经销商和医疗机构合作,大规模提供高质量的医用耗材。",
    },
    ctaLabel: {
      en: "Become a Partner",
      uz: "Hamkor bo'ling",
      ru: "Стать партнёром",
      zh: "成为合作伙伴",
    },
    ctaHref: "/contact",
  },
];
