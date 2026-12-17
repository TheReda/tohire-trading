import Link from "next/link";
import type { Metadata } from "next";
import QuoteBuilder from "./QuoteBuilder";
import LanguageSwitch from "./LanguageSwitch";
import DocumentLocale from "./DocumentLocale";
import { direction, homeUrls, millUrls, quoteUrls, locale, type Lang } from "../lib/site-locales";
import site from "./TradingHome.module.css";
import desk from "./BuyerDesk.module.css";

export const buyerUrls = quoteUrls;
const copy = {
  en: {
    tag: "TOHIRE · Buyer desk",
    title: "Build your recovered paper quote request",
    description: "Prepare a mill-ready request for OCC, NCC, mixed paper or SOP from Morocco. Specify tonnage, delivery port, Incoterm and your mill’s acceptance criteria.",
    intro: "Specify the grade, tonnage and delivery terms your mill needs. Get a structured brief you can share with us or with your purchasing team.",
    start: "Build my request", guide: "Read the buying checklist", sourcing: "Sourcing from Morocco",
    checklist: "Three things to agree before booking",
    items: [
      ["Use the grade and the spec", "Use the EN 643 reference where relevant and attach your mill specification if it differs. A trade name or an OCC ratio alone doesn’t define moisture, non-paper components or other acceptance limits."],
      ["Make the quote comparable", "Ask for the named port, Incoterm, shipment window and validity. Check which destination charges are included before comparing offers."],
      ["Agree on evidence and documents", "Specify any bale photos, test or inspection requirements, and the documents your mill needs before booking. For a trial lot, agree on how the mill will assess it before discussing recurring volumes."],
    ],
    source: "Technical reference: Cepi’s recovered paper quality-control guidelines",
    footer: "Casablanca, Morocco",
  },
  fr: {
    tag: "TOHIRE · Espace acheteurs",
    title: "Préparez votre demande de cotation papier et carton",
    description: "Préparez votre demande d’achat de papier et carton de récupération au Maroc : OCC, NCC, papiers mélangés, SOP, tonnage, port et Incoterm.",
    intro: "Indiquez la qualité, le tonnage et les conditions de livraison dont votre papeterie a besoin. Obtenez un cahier des charges à partager avec TOHIRE ou votre équipe achats.",
    start: "Préparer ma demande", guide: "Voir la checklist d’achat", sourcing: "Approvisionnement au Maroc",
    checklist: "Trois points à convenir avant de réserver",
    items: [
      ["Précisez la qualité et ses limites", "Indiquez la référence EN 643 si elle s’applique et joignez le cahier des charges de l’usine s’il diffère. Un nom commercial ou un ratio OCC ne définit pas à lui seul les limites d’humidité, de composants non papetiers ou d’autres indésirables."],
      ["Comparez des offres sur la même base", "Demandez le port nommé, l’Incoterm, la période d’expédition et la durée de validité. Vérifiez quels frais à destination sont inclus avant de comparer les prix."],
      ["Convenez des contrôles et des documents", "Précisez les photos des balles, les tests ou inspections et les documents requis. Pour un lot d’essai, convenez des critères d’acceptation de l’usine avant d’envisager un programme régulier."],
    ],
    source: "Référence technique : guide Cepi sur le contrôle qualité des papiers à recycler",
    footer: "Casablanca, Maroc",
  },
  ar: {
    tag: "TOHIRE · مساحة المشترين",
    title: "أعد طلب عرض سعر للورق والكرتون",
    description: "حدد نوع الورق المسترجع والكمية وميناء الوصول وشروط التسليم للحصول على طلب عرض سعر جاهز للمشاركة.",
    intro: "حدد نوع المادة والكمية وشروط التسليم التي يحتاجها مصنعك. جهّز طلبا يمكنك مشاركته معنا أو مع فريق المشتريات.",
    start: "إعداد الطلب", guide: "نقاط للاتفاق قبل الشحن", sourcing: "التوريد من المغرب",
    checklist: "ثلاث نقاط اتفق عليها قبل الشحن",
    items: [
      ["حدد النوع والمواصفات", "اذكر مرجع EN 643 إن كان ينطبق وأرفق مواصفات مصنعك. الاسم التجاري وحده لا يحدد نسبة الرطوبة أو الشوائب المقبولة."],
      ["قارن العروض على نفس الأساس", "اطلب اسم الميناء وشروط التسليم وفترة الشحن ومدة صلاحية العرض. اسأل عن الرسوم المشمولة في ميناء الوصول."],
      ["اتفق على الفحص والوثائق", "حدد الصور أو الفحوصات والوثائق المطلوبة. إذا طلبت شحنة تجريبية، اتفق على طريقة تقييمها قبل طلب كميات منتظمة."],
    ],
    source: "دليل Cepi لمراقبة جودة الورق المسترجع (بالإنجليزية)",
    footer: "الدار البيضاء، المغرب",
  },
};
export function buyerMetadata(lang: Lang): Metadata {
  const { title, description } = copy[lang];
  return { title, description, alternates: { canonical: buyerUrls[lang], languages: buyerUrls }, openGraph: { title, description, url: buyerUrls[lang], images: ["/opengraph-image"], locale: locale[lang] } };
}
export default function BuyerDesk({ lang }: { lang: Lang }) {
  const t = copy[lang];
  return <div className={site.site} lang={lang} dir={direction(lang)}>
    <DocumentLocale lang={lang} />
    <header className={site.header}><div className={site.headerInner}>
      <Link href={homeUrls[lang]} className={site.brand}><span dir="ltr"><strong>TOHIRE</strong><small>TRADING MOROCCO</small></span></Link>
      <LanguageSwitch lang={lang} urls={buyerUrls} />
    </div></header>
    <main>
      <section className={desk.hero}><div className={desk.wrap}>
        <p>{t.tag}</p><h1>{t.title}</h1><div className={desk.intro}>{t.intro}</div>
        <div className={site.actions}><a href="#prepare" className={site.primary}>{t.start}</a><a href="#checklist" className={site.secondary}>{t.guide}</a></div>
      </div></section>
      <section aria-label={t.start} id="prepare" className={`${desk.wrap} ${desk.prepare}`}><QuoteBuilder lang={lang} /></section>
      <section id="checklist" className={desk.checklist}><div className={desk.wrap}>
        <h2>{t.checklist}</h2><ol>{t.items.map(([title, body], i) => <li key={title}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
        <a href="https://www.cepi.org/wp-content/uploads/2021/09/REC-18-024-002.pdf">{t.source} (PDF)</a>
        <Link href={millUrls[lang]}>{t.sourcing}</Link>
      </div></section>
    </main>
    <footer className={site.footer}><div className={site.footerInner}><strong>TOHIRE TRADING MOROCCO SARL</strong><p>{t.footer}</p><a href="mailto:contact@tohiretrading.com">contact@tohiretrading.com</a></div></footer>
  </div>;
}
