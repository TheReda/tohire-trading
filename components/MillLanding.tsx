import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import styles from "./TradingHome.module.css";
import { direction, homeUrls, millUrls, quoteUrls as buyerUrls, gradeUrls, locale, type Lang } from "../lib/site-locales";
import LanguageSwitch from "./LanguageSwitch";
import DocumentLocale from "./DocumentLocale";

const grades = [
  { en: "OCC 1.05: recovered corrugated boxes", fr: "OCC 1.05 : cartons ondulés récupérés", ar: "كرتون مموج مستعمل (OCC 1.05)", urls: gradeUrls.occ },
  { en: "NCC 4.01: new corrugated cuttings", fr: "NCC 4.01 : chutes neuves de carton ondulé", ar: "قصاصات كرتون جديدة (NCC 4.01)", urls: gradeUrls.ncc },
  { en: "1.02: sorted mixed paper and board", fr: "1.02 : papiers et cartons mélangés triés", ar: "ورق وكرتون مختلط بعد الفرز (1.02)", urls: gradeUrls.mixed },
  { en: "SOP 2.05: sorted office paper", fr: "SOP 2.05 : papiers de bureau triés", ar: "ورق مكاتب مفروز (SOP 2.05)", urls: gradeUrls.sop },
] as const;
const content = {
  en: {
    title: "Buy recovered paper from Morocco",
    description: "Source OCC, NCC and other EN 643 grades for your mill. TOHIRE coordinates quality requirements, shipment and export documentation from Morocco.",
    heading: "Recovered paper from Morocco for paper mills",
    label: "For mills and industrial buyers",
    intro: "Source baled paper and board through TOHIRE in Casablanca. Tell us what your mill needs and where it needs to go. We’ll confirm the specification, availability and shipping options for the proposed lot.",
    quote: "Request a quotation", all: "Explore the grades", gradeTitle: "Choose the grade your mill needs",
    detail: "Send the information needed for a quote",
    cards: [
      ["Grade and specification", "Include the EN 643 grade or your mill’s specification, plus moisture and contamination limits if applicable."],
      ["Volume and timing", "Share your trial or monthly tonnage and target loading window. Availability is confirmed for each request."],
      ["Destination and delivery term", "Specify the discharge port and preferred Incoterm. We can discuss FOB, CFR or CIF based on the shipment."],
    ],
    faqTitle: "Before requesting a shipment",
    faq: [
      ["Can I start with a trial lot?", "Share your target tonnage and loading window. We’ll confirm whether a suitable trial lot is available."],
      ["Which ports can you load from?", "Casablanca and Tanger Med are assessed according to the loading location, sailing and destination."],
      ["What can you confirm before loading?", "We agree the grade, condition, packing and documentation requirements before booking. Tell us if your mill needs specific photos or inspection records."],
    ],
  },
  fr: {
    title: "Acheter du papier et du carton de récupération au Maroc",
    description: "Approvisionnement des papeteries en carton OCC, chutes NCC et autres qualités EN 643. TOHIRE coordonne la qualité, le transport et les documents export.",
    heading: "Papiers et cartons de récupération du Maroc pour les papeteries",
    label: "Pour les papeteries et acheteurs industriels",
    intro: "TOHIRE, basé à Casablanca, vous aide à sourcer des papiers et cartons en balles. Indiquez la qualité recherchée et votre destination. Nous confirmerons les spécifications, la disponibilité et les options d’expédition pour le lot proposé.",
    quote: "Demander une cotation", all: "Voir les qualités", gradeTitle: "Choisir la qualité adaptée à votre papeterie",
    detail: "Les informations à fournir pour chiffrer votre demande",
    cards: [
      ["Qualité et spécifications", "Indiquez la qualité EN 643 ou le cahier des charges de votre usine, notamment les limites d’humidité et d’indésirables, si elles s’appliquent."],
      ["Tonnage et calendrier", "Précisez le tonnage d’essai ou le tonnage mensuel et la période de chargement souhaitée. La disponibilité se confirme au cas par cas."],
      ["Destination et Incoterm", "Indiquez le port de destination et l’Incoterm souhaité. Nous étudions le FOB, le CFR ou le CIF selon l’expédition."],
    ],
    faqTitle: "Avant de prévoir une expédition",
    faq: [
      ["Peut-on commencer par un lot d’essai ?", "Indiquez le tonnage et la période de chargement souhaités. Nous vous confirmerons si un lot adapté est disponible."],
      ["Quels ports de départ pouvez-vous proposer ?", "Casablanca et Tanger Med sont étudiés selon le lieu de chargement, les départs disponibles et le port de destination."],
      ["Que peut-on confirmer avant le chargement ?", "Nous convenons de la qualité, de l’état du lot, du conditionnement et des documents avant la réservation. Précisez si votre papeterie demande des photos ou un rapport d’inspection."],
    ],
  },
  ar: {
    title: "شراء الورق والكرتون المسترجع من المغرب",
    description: "توريد الورق والكرتون المسترجع إلى مصانع الورق، مع تنسيق المواصفات والشحن ووثائق التصدير.",
    heading: "ورق وكرتون مسترجع من المغرب لمصانع الورق",
    label: "لمصانع الورق والمشترين",
    intro: "تساعدك TOHIRE من الدار البيضاء على شراء الورق والكرتون في بالات. حدد النوع والوجهة، وسنؤكد المواصفات والتوفر وخيارات الشحن للشحنة المقترحة.",
    quote: "اطلب عرض سعر", all: "عرض المواد", gradeTitle: "اختر النوع المناسب لمصنعك",
    detail: "ما المعلومات اللازمة لطلب عرض سعر؟",
    cards: [
      ["النوع والمواصفات", "اذكر مرجع EN 643 أو مواصفات مصنعك، بما فيها حدود الرطوبة والشوائب إذا كانت مطلوبة."],
      ["الكمية والموعد", "حدد كمية الشحنة التجريبية أو الكمية الشهرية وفترة التحميل المطلوبة. نؤكد التوفر لكل طلب."],
      ["الوجهة وشروط التسليم", "حدد ميناء الوصول وشروط التسليم المفضلة. نناقش FOB أو CFR أو CIF حسب الشحنة."],
    ],
    faqTitle: "أسئلة قبل الشحن",
    faq: [
      ["هل يمكن البدء بشحنة تجريبية؟", "اذكر الكمية وفترة التحميل. سنؤكد إن كانت هناك شحنة مناسبة."],
      ["ما موانئ التحميل؟", "ندرس الشحن من الدار البيضاء أو طنجة المتوسط بحسب مكان التحميل ومواعيد الإبحار والوجهة."],
      ["ما الذي نتفق عليه قبل التحميل؟", "نتفق على النوع وحالة البضاعة والتعبئة والوثائق قبل الحجز. أخبرنا إذا كنت تحتاج إلى صور أو تقرير فحص."],
    ],
  },
};

export function millMetadata(lang: Lang): Metadata {
  const { title, description } = content[lang];
  const url = millUrls[lang];
  return { title, description, alternates: { canonical: url, languages: millUrls }, openGraph: { title, description, url, images: ["/opengraph-image"], locale: locale[lang] }, twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] } };
}

export default function MillLanding({ lang }: { lang: Lang }) {
  const t = content[lang];
  const fr = lang === "fr";
  const ar = lang === "ar";
  const home = homeUrls[lang];
  const quote = buyerUrls[lang];
  return <main className={styles.site} lang={lang} dir={direction(lang)}>
    <DocumentLocale lang={lang} />
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link className={styles.brand} href={home}><span dir="ltr"><strong>TOHIRE</strong><small>TRADING MOROCCO</small></span></Link>
        <LanguageSwitch lang={lang} urls={millUrls} />
      </div>
    </header>
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{t.label}</p>
          <h1>{t.heading}</h1>
          <p>{t.intro}</p>
          <div className={styles.actions}><Link className={styles.primary} href={quote}>{t.quote}</Link><a className={styles.secondary} href="#grades">{t.all}</a></div>
        </div>
        <figure className={styles.heroPhoto}><Image src="/images/editorial/hero.webp" fill priority sizes="(max-width: 820px) 100vw, 48vw" alt={ar ? "صورة توضيحية لبالات كرتون مموج" : fr ? "Illustration de carton ondulé en balles" : "Illustration of baled corrugated board"} /><figcaption>{ar ? "صورة توضيحية" : fr ? "Visuel d’illustration" : "Illustrative image"}</figcaption></figure>
      </div>
    </section>
    <section className={styles.section} id="grades">
      <h2>{t.gradeTitle}</h2>
      <div className={styles.resourceLinks}>{grades.map(g => <Link key={g.urls.en} href={g.urls[lang]}>{g[lang]}</Link>)}</div>
    </section>
    <section className={styles.services}><div className={styles.section}>
      <h2>{t.detail}</h2>
      <div className={styles.steps}>{t.cards.map(([label, copy]) => <article key={label}><h3>{label}</h3><p>{copy}</p></article>)}</div>
    </div></section>
    <section className={styles.section}>
      <h2>{t.faqTitle}</h2>
      <div className={styles.millFaq}>{t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      <div className={styles.actions}><Link className={styles.headerContact + " font-semibold"} href={quote}>{t.quote}</Link></div>
    </section>
    <footer className={styles.footer}><div className={styles.footerInner}><strong>TOHIRE TRADING MOROCCO SARL</strong><p>{ar ? "الدار البيضاء، المغرب" : fr ? "Casablanca, Maroc" : "Casablanca, Morocco"}</p><a href="mailto:contact@tohiretrading.com">contact@tohiretrading.com</a></div></footer>
  </main>;
}
