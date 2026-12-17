import Link from "next/link";
import type { Lang } from "../lib/site-locales";
import ThemeToggle from "./ThemeToggle";
import styles from "./LanguageSwitch.module.css";

const locales = [
  { code: "en", short: "EN", name: "Read in English" },
  { code: "fr", short: "FR", name: "Lire en français" },
  { code: "ar", short: "العربية", name: "اقرأ بالعربية" },
] as const;
const label = { en: "Language", fr: "Langue", ar: "اللغة" };

export default function LanguageSwitch({ lang, urls }: { lang: Lang; urls: Record<Lang, string> }) {
  return <div className={styles.controls}><nav className={styles.switcher} aria-label={label[lang]} dir="ltr">
    {locales.map(({ code, short, name }) =>
      <Link key={code} href={urls[code]} hrefLang={code} lang={code} aria-label={name} aria-current={code === lang ? "page" : undefined}>{short}</Link>)}
  </nav><ThemeToggle lang={lang} /></div>;
}
