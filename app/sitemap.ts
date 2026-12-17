import type { MetadataRoute } from "next";
import { gradeUrls, homeUrls, millUrls, quoteUrls } from "../lib/site-locales";

const base = "https://www.tohiretrading.com";
export default function sitemap(): MetadataRoute.Sitemap {
  const families = [homeUrls, ...Object.values(gradeUrls), millUrls, quoteUrls];
  return [
    ...families.flatMap(({ en, fr, ar }) => [en, fr, ar].map(path => ({
      url: base + path, alternates: { languages: { en: base + en, fr: base + fr, ar: base + ar } },
    }))),
    { url: base + "/en643" },
  ];
}
