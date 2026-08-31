import type { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "cat-syringes",
    slug: "disposable-syringes",
    order: 1,
    active: true,
    image:
      "https://images.pexels.com/photos/7722607/pexels-photo-7722607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000",
    name: {
      en: "Disposable Syringes",
      uz: "Bir martalik shprislar",
      ru: "Одноразовые шприцы",
      zh: "一次性注射器",
    },
    description: {
      en: "Sterile disposable syringes in a full range of sizes, including Luer Lock, Luer Slip and insulin variants.",
      uz: "Luer Lock, Luer Slip va insulin turlarini o'z ichiga olgan, to'liq o'lchamdagi steril bir martalik shprislar.",
      ru: "Стерильные одноразовые шприцы полного размерного ряда, включая варианты Luer Lock, Luer Slip и инсулиновые.",
      zh: "全规格一次性无菌注射器,包括鲁尔锁口、鲁尔滑口及胰岛素注射器。",
    },
  },
  {
    id: "cat-infusion",
    slug: "infusion-sets",
    order: 2,
    active: true,
    image:
      "https://images.pexels.com/photos/6010936/pexels-photo-6010936.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000",
    name: {
      en: "Infusion Sets",
      uz: "Infuzion tizimlar",
      ru: "Инфузионные системы",
      zh: "输液器",
    },
    description: {
      en: "Disposable infusion sets engineered for safe, accurate fluid delivery in clinical environments.",
      uz: "Klinik sharoitlarda xavfsiz va aniq suyuqlik yetkazish uchun mo'ljallangan bir martalik infuzion tizimlar.",
      ru: "Одноразовые инфузионные системы, разработанные для безопасной и точной подачи растворов в клинических условиях.",
      zh: "专为临床环境中安全、精准输液而设计的一次性输液器。",
    },
  },
  {
    id: "cat-needles",
    slug: "injection-needles",
    order: 3,
    active: true,
    image:
      "https://images.pexels.com/photos/5207018/pexels-photo-5207018.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000",
    name: {
      en: "Injection Needles",
      uz: "In'yeksion ignalar",
      ru: "Инъекционные иглы",
      zh: "注射针头",
    },
    description: {
      en: "Precision-ground hypodermic needles and scalp vein sets designed for patient comfort and reliability.",
      uz: "Bemor uchun qulaylik va ishonchlilikni ta'minlaydigan aniq ishlangan ignalar va peri-venoz kanyulalar.",
      ru: "Точно заточенные инъекционные иглы и системы «бабочка», обеспечивающие комфорт и надёжность для пациента.",
      zh: "精密研磨的皮下注射针头及头皮针,兼顾患者舒适度与可靠性。",
    },
  },
  {
    id: "cat-consumables",
    slug: "medical-consumables",
    order: 4,
    active: true,
    image:
      "https://images.pexels.com/photos/7722685/pexels-photo-7722685.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1000",
    name: {
      en: "Medical Consumables",
      uz: "Tibbiy sarf materiallari",
      ru: "Медицинские расходные материалы",
      zh: "医用耗材",
    },
    description: {
      en: "A broader range of disposable medical consumables including kits, masks and protective supplies.",
      uz: "To'plamlar, niqoblar va himoya vositalarini o'z ichiga olgan bir martalik tibbiy sarf materiallarining kengroq assortimenti.",
      ru: "Более широкий ассортимент одноразовых медицинских расходных материалов, включая наборы, маски и средства защиты.",
      zh: "更广泛的一次性医用耗材系列,包括套装、口罩及防护用品。",
    },
  },
];
