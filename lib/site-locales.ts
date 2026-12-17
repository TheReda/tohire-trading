export type Lang = "en" | "fr" | "ar";
export const homeUrls = { en: "/", fr: "/fr", ar: "/ar" } as const;
export const millUrls = { en: "/en/wastepaper-morocco", fr: "/fr/achat-papier-recycle-maroc", ar: "/ar/paper-morocco" } as const;
export const quoteUrls = { en: "/en/recovered-paper-quote", fr: "/fr/cotation-papier-recuperation", ar: "/ar/quote" } as const;
export const gradeUrls = {
  occ: { en: "/en/occ", fr: "/fr/occ-carton-maroc", ar: "/ar/occ" },
  ncc: { en: "/en/shavings-ncc", fr: "/fr/chutes-carton-ncc", ar: "/ar/ncc" },
  mixed: { en: "/en/mixed-paper", fr: "/fr/papiers-melanges", ar: "/ar/mixed-paper" },
  sop: { en: "/en/sop-office-paper", fr: "/fr/papiers-bureau-tries", ar: "/ar/office-paper" },
} as const;
export const locale = { en: "en_GB", fr: "fr_MA", ar: "ar_MA" } as const;
export const direction = (lang: Lang) => lang === "ar" ? "rtl" : "ltr";
