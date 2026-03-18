import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type Lang = "en" | "ar";

type Dict = Record<string, { en: string; ar: string }>;

const dict: Dict = {
  home: { en: "Home", ar: "الرئيسية" },
  menu: { en: "Menu", ar: "القائمة" },
  about: { en: "About", ar: "من نحن" },
  contact: { en: "Contact", ar: "تواصل" },
  orderNow: { en: "Order now", ar: "اطلب الآن" },
  cart: { en: "Cart", ar: "السلة" },
  explore: { en: "Explore Menu", ar: "تصفح القائمة" },
  crafted: { en: "Crafted with love — MZ-delice", ar: "مصنوع بحب — MZ-delice" },

  topList: { en: "Top Picks", ar: "الأكثر طلباً" },
  seasonal: { en: "Seasonal", ar: "موسمي" },
  collections: { en: "Collections", ar: "التصنيفات" },

  filter: { en: "Filter", ar: "فلترة" },
  search: { en: "Search...", ar: "بحث..." },
  sort: { en: "Sort", ar: "ترتيب" },
  price: { en: "Max price", ar: "أقصى ثمن" },
  tags: { en: "Tags", ar: "وسوم" },

  footerMadeBy: {
    en: "Homemade premium meals crafted by",
    ar: "وجبات منزلية ممتازة من إعداد",
  },
  tip: { en: "Tip", ar: "نصيحة" },
  replaceLinks: {
    en: "Replace these links later with your real Instagram/TikTok pages.",
    ar: "بدّل هذه الروابط لاحقاً بروابط إنستغرام/تيك توك الحقيقية.",
  },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: keyof typeof dict) => string;
  dir: "ltr" | "rtl";
};

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("mz_lang");
    return saved === "ar" || saved === "en" ? saved : "en";
  });

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    localStorage.setItem("mz_lang", lang);
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang, dir]);

  const value = useMemo<Ctx>(() => {
    return {
      lang,
      setLang,
      dir,
      t: (key) => dict[key][lang],
    };
  }, [lang, dir]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
