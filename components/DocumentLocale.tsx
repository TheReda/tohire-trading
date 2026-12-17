"use client";
import { useEffect } from "react";
import { direction, type Lang } from "../lib/site-locales";

export default function DocumentLocale({ lang }: { lang: Lang }) {
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = direction(lang);
    return () => {
      root.lang = "en";
      root.removeAttribute("dir");
    };
  }, [lang]);
  return null;
}
