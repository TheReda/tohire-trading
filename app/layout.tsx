import type { Metadata } from "next";
import "./globals.css";
import { themeBoot } from "../lib/site-theme";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tohiretrading.com"),
  title: { default: "Recovered Paper Trading in Morocco | TOHIRE", template: "%s | TOHIRE" },
  description: "TOHIRE Trading Morocco connects recovered paper suppliers and mills. OCC, NCC, mixed paper and export logistics from Casablanca.",
  alternates: { canonical: "/", languages: { en: "/", fr: "/fr", ar: "/ar", "x-default": "/" } },
  openGraph: { url: "/", siteName: "TOHIRE Trading Morocco", locale: "en_GB", title: "Recovered Paper Trading in Morocco | TOHIRE", description: "Recovered paper sourcing and export logistics from Casablanca.", images: ["/opengraph-image"], type: "website" },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TOHIRE Trading Morocco",
  legalName: "TOHIRE Trading Morocco SARL",
  url: "https://www.tohiretrading.com/",
  address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", email: "contact@tohiretrading.com", telephone: "+31621939420", availableLanguage: ["English", "French"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeBoot }} /></head><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} /></body></html>;
}
