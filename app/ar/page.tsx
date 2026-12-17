import type { Metadata } from "next";
import TradingHome from "../../components/TradingHome";
import { homeUrls } from "../../lib/site-locales";
const title = "تجارة الورق والكرتون المسترجع في المغرب";
const description = "تورد TOHIRE الورق والكرتون المسترجع لمصانع الورق، وتنسق الشحن ووثائق التصدير من الدار البيضاء.";
export const metadata: Metadata = {
  title, description,
  alternates: { canonical: homeUrls.ar, languages: { ...homeUrls, "x-default": homeUrls.en } },
  openGraph: { title, description, locale: "ar_MA", url: homeUrls.ar, images: ["/opengraph-image"] },
};
export default function ArabicHome() { return <TradingHome lang="ar" />; }
