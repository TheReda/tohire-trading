import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./TradingHome.module.css";
import { direction, homeUrls, quoteUrls as buyerUrls, gradeUrls, locale, type Lang } from "../lib/site-locales";
import LanguageSwitch from "./LanguageSwitch";
import DocumentLocale from "./DocumentLocale";
import { GradeContactActions, OccBuyerQuestions } from "./GradeBuyerProof";

const data = {
  occ: { code: "1.05", image: "occ.webp", en: ["Old corrugated containers (OCC)", "Recovered corrugated boxes and sheets, sorted and prepared for shipment."], fr: ["Cartons ondulés usagés (OCC)", "Caisses et plaques de carton ondulé récupérées, triées et préparées pour l’expédition."], ar: ["كرتون مموج مستعمل (OCC)", "صناديق وألواح كرتون مموج مستعملة، تفرز وتجهز للشحن."], urls: gradeUrls.occ },
  ncc: { code: "4.01", image: "ncc.webp", en: ["New corrugated cuttings (NCC)", "Unused offcuts from corrugated board converting and production."], fr: ["Chutes neuves de carton ondulé (NCC)", "Chutes neuves issues de la production et de la transformation du carton ondulé."], ar: ["قصاصات كرتون مموج جديدة (NCC)", "قصاصات غير مستعملة من تصنيع الكرتون المموج وتحويله."], urls: gradeUrls.ncc },
  mixed: { code: "1.02", image: "mixed.webp", en: ["Sorted mixed paper and board", "Sorted mixtures of paper and board. The composition is confirmed for each lot."], fr: ["Papiers et cartons mélangés triés", "Mélanges de papiers et de cartons triés. La composition est confirmée pour chaque lot."], ar: ["ورق وكرتون مختلط بعد الفرز", "خليط من الورق والكرتون بعد الفرز. نؤكد تركيبة كل شحنة على حدة."], urls: gradeUrls.mixed },
  sop: { code: "2.05", image: "sop.webp", en: ["Sorted office paper (SOP)", "Sorted office paper for mill supply. Packing and specifications are confirmed before shipment."], fr: ["Papiers de bureau triés (SOP)", "Papiers de bureau triés destinés aux papeteries. Le conditionnement et les spécifications sont confirmés avant expédition."], ar: ["ورق مكاتب مفروز (SOP)", "ورق مكاتب مفروز لمصانع الورق. نؤكد المواصفات والتعبئة قبل الشحن."], urls: gradeUrls.sop },
} as const;
type Grade = keyof typeof data;

export function gradeMetadata(grade: Grade, lang: Lang): Metadata {
  const d = data[grade];
  const url = d.urls[lang];
  const [title, description] = d[lang];
  return { title: `${title} · EN 643 ${d.code}`, description, alternates: { canonical: url, languages: d.urls }, openGraph: { title, description, url, locale: locale[lang], images: ["/opengraph-image"] } };
}
export default function GradeDetail({ grade, lang }: { grade: Grade; lang: Lang }) {
  const d = data[grade];
  const fr = lang === "fr";
  const ar = lang === "ar";
  const home = homeUrls[lang];
  const [title, desc] = d[lang];
  const quoteHref = `${buyerUrls[lang]}?grade=${grade}#prepare`;
  const quoteLabel = grade === "occ"
    ? (ar ? "اطلب عرض سعر لكرتون OCC" : fr ? "Demander une cotation OCC" : "Request an OCC quote")
    : (ar ? "اطلب عرض سعر" : fr ? "Demander une cotation" : "Request a quotation");
  return <main className={styles.site} lang={lang} dir={direction(lang)}>
    <DocumentLocale lang={lang} />
    <div className={styles.header}>
      <div className={styles.headerInner}>
        <Link href={home} className={styles.brand}><span dir="ltr"><strong>TOHIRE</strong><small>TRADING MOROCCO</small></span></Link>
        <LanguageSwitch lang={lang} urls={d.urls} />
      </div>
    </div>
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <Link href={home + "#materials"} className="underline">{ar ? "جميع المواد" : fr ? "Toutes les matières" : "All grades"}</Link>
          <p className={styles.eyebrow + " mt-5"}><bdi dir="ltr">EN 643 · {d.code}</bdi></p>
          <h1>{title}</h1>
          <p>{desc}</p>
          <GradeContactActions lang={lang} quoteHref={quoteHref} quoteLabel={quoteLabel} contactHref={home + "#contact"} />
        </div>
        <figure className={styles.heroPhoto}><Image src={"/images/editorial/" + d.image} alt={(ar ? "صورة توضيحية: " : fr ? "Illustration : " : "Illustration: ") + title} fill priority sizes="(max-width: 820px) 100vw, 48vw" /><figcaption>{ar ? "صورة توضيحية" : fr ? "Visuel d’illustration" : "Illustrative image"}</figcaption></figure>
      </div>
    </section>
    {grade === "occ" && <OccBuyerQuestions lang={lang} quoteHref={quoteHref} quoteLabel={quoteLabel} />}
    <section className={styles.section}>
      <h2>{ar ? "ما الذي يجب ذكره في الطلب؟" : fr ? "Préparer votre demande" : "What to include in your enquiry"}</h2>
      <p className={styles.intro}>{ar ? "اذكر الكمية وطريقة التعبئة ومكان التحميل أو ميناء الوصول، وأي متطلبات تتعلق بالجودة وموعد الشحن." : fr ? "Précisez le tonnage, le conditionnement, le lieu de chargement ou le port de destination ainsi que vos exigences de qualité et de délai." : "Include tonnage, packing, loading location or destination port, and any quality or timing requirements."}</p>
      <div className={styles.resourceLinks}>{Object.values(data).filter(x => x !== d).map(x => <Link key={x.code} href={x.urls[lang]}>{x[lang][0]}</Link>)}</div>
    </section>
    <footer className={styles.footer}><div className={styles.footerInner}><strong>TOHIRE TRADING MOROCCO SARL</strong><p>{ar ? "الدار البيضاء، المغرب" : fr ? "Casablanca, Maroc" : "Casablanca, Morocco"}</p><a href="mailto:contact@tohiretrading.com">contact@tohiretrading.com</a></div></footer>
  </main>;
}
