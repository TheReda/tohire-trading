import type { MetadataRoute } from "next";

const base = "https://www.tohiretrading.com";
const paired = [
  ["/", "/fr"],
  ["/en/occ", "/fr/occ-carton-maroc"],
  ["/en/mixed-paper", "/fr/papiers-melanges"],
  ["/en/shavings-ncc", "/fr/chutes-carton-ncc"],
  ["/en/sop-office-paper", "/fr/papiers-bureau-tries"],
] as const;
const single = ["/en/wastepaper-morocco", "/en643"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paired.flatMap(([en, fr]) => [en, fr].map(path => ({
      url: base + path, alternates: { languages: { en: base + en, fr: base + fr } },
    }))),
    ...single.map(path => ({ url: base + path })),
  ];
}
