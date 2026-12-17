"use client";
import { useEffect, useState } from "react";
import Script from "next/script";

const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
const enabled = Boolean(id && /^G-[A-Z0-9]+$/.test(id) && id !== "G-XXXXXXX");
export default function AnalyticsConsent({ lang }: { lang: "en" | "fr" | "ar" }) {
  const [choice, setChoice] = useState<"unknown" | "accepted" | "declined" | null>(null);
  const fr = lang === "fr";
  useEffect(() => {
    if (!enabled) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem("cookieConsent"); } catch {}
    setChoice(saved === "accepted" || saved === "declined" ? saved : "unknown");
  }, []);
  function choose(value: "accepted" | "declined") {
    try { localStorage.setItem("cookieConsent", value); } catch {}
    setChoice(value);
  }
  if (!enabled) return null;
  if (choice === "accepted") return <>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
    <Script id="tohire-analytics" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(id)});`}</Script>
  </>;
  if (choice !== "unknown") return null;
  return <aside aria-label={lang === "ar" ? "قياس زيارات الموقع" : fr ? "Mesure d’audience" : "Analytics consent"} className="fixed bottom-3 inset-x-3 z-40 mx-auto max-w-lg rounded-lg border border-[var(--theme-border)] bg-[var(--consent-bg)] p-4 text-[var(--form-text)] shadow-lg">
    <p>{lang === "ar" ? "هل تسمح بملفات تعريف الارتباط لقياس زيارات الموقع؟" : fr ? "Autoriser les cookies de mesure d’audience ?" : "Allow analytics cookies?"}</p>
    <div className="mt-2 flex flex-wrap gap-3">
      <button className="rounded border border-[var(--theme-border)] px-3 py-2" onClick={() => choose("declined")}>{lang === "ar" ? "رفض" : fr ? "Refuser" : "Decline"}</button>
      <button className="rounded border border-[var(--theme-border)] px-3 py-2" onClick={() => choose("accepted")}>{lang === "ar" ? "سماح" : fr ? "Autoriser" : "Allow"}</button>
    </div>
  </aside>;
}
