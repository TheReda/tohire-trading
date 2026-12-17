import type { Metadata } from "next";
import TradingHome from "../../components/TradingHome";
export const metadata: Metadata = {
  title: "Négoce de papiers et cartons récupérés au Maroc",
  description: "TOHIRE Trading Morocco relie fournisseurs et papeteries. Carton OCC, chutes NCC, papiers mélangés et coordination export depuis Casablanca.",
  alternates: { canonical: "/fr", languages: { en: "/", fr: "/fr", ar: "/ar", "x-default": "/" } },
  openGraph: { locale: "fr_MA", url: "/fr", title: "TOHIRE | Papiers et cartons récupérés au Maroc", description: "Négoce B2B et coordination export depuis Casablanca.", images: ["/opengraph-image"] },
};
export default function FrenchHome() { return <TradingHome lang="fr" />; }
