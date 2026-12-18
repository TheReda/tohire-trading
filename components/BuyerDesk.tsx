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
    checklist: "Before you confirm a shipment",
    checklistIntro: "You don’t need every detail to request a price. Confirm these three points before placing an order.",
    checklistAction: "Go to my quote request",
    items: [
      ["Confirm what your mill will accept", "Give the grade and, where applicable, its EN 643 reference. State your limits for moisture and non-paper material, and flag any other material your mill rejects."],
      ["Check what the price covers", "Confirm the price per metric tonne, currency, Incoterm and named port (e.g. CFR Gemlik). Check which destination charges are included, the loading window and when the offer expires."],
      ["Agree on checks and paperwork", "Decide what you need to see before loading, such as bale photos or an inspection report, and which shipping documents you’ll need. For a trial lot, agree on how your mill will assess it."],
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
    checklist: "Avant de confirmer une expédition",
    checklistIntro: "Inutile d’avoir tous les détails pour demander un prix. Validez ces trois points avant de passer commande.",
    checklistAction: "Accéder à ma demande de cotation",
    items: [
      ["Validez les critères de votre papeterie", "Indiquez la qualité et, si applicable, sa référence EN 643. Précisez vos limites d’humidité et de matières non papetières, ainsi que les matières que votre usine refuse."],
      ["Vérifiez ce que couvre le prix", "Confirmez le prix par tonne, la devise, l’Incoterm et le port nommé (ex. : CFR Gemlik). Vérifiez les frais à destination inclus, la période de chargement et la date de validité de l’offre."],
      ["Convenez des contrôles et des documents", "Précisez ce que vous souhaitez voir avant le chargement, par exemple des photos des balles ou un rapport d’inspection, ainsi que les documents d’expédition nécessaires. Pour un lot d’essai, convenez de la méthode d’évaluation avec votre usine."],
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
    checklist: "قبل تأكيد الشحنة",
    checklistIntro: "يمكنك طلب السعر دون تحديد كل التفاصيل. اتفق على هذه النقاط الثلاث قبل تأكيد الطلب.",
    checklistAction: "الانتقال إلى طلب عرض السعر",
    items: [
      ["حدد ما يقبله مصنعك", "اذكر نوع الورق ومرجع EN 643 إذا كان ينطبق. حدد الحد المسموح به للرطوبة والمواد غير الورقية، واذكر أي مواد أخرى لا يقبلها مصنعك."],
      ["تحقق مما يشمله السعر", "أكد سعر الطن والعملة وشروط التسليم واسم الميناء (مثال: CFR Gemlik). اسأل عن الرسوم المشمولة في ميناء الوصول وفترة التحميل وتاريخ انتهاء العرض."],
      ["اتفق على الفحص والوثائق", "حدد ما تريد مراجعته قبل التحميل، مثل صور البالات أو تقرير الفحص، واذكر وثائق الشحن المطلوبة. إذا كانت الشحنة تجريبية، اتفق على طريقة تقييمها في مصنعك."],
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
      <section id="checklist" aria-labelledby="buyer-checklist-heading" className={desk.checklist}><div className={desk.wrap}>
        <h2 id="buyer-checklist-heading">{t.checklist}</h2>
        <p className={desk.checklistIntro}>{t.checklistIntro}</p>
        <ol>{t.items.map(([title, body], i) => <li key={title}><span aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{body}</p></li>)}</ol>
        <div className={desk.checklistActions}>
          <a href="#prepare" className={site.primary}>{t.checklistAction}</a>
          <div className={desk.checklistResources}>
            <a href="https://www.cepi.org/wp-content/uploads/2021/09/REC-18-024-002.pdf">{t.source} (PDF)</a>
            <Link href={millUrls[lang]}>{t.sourcing}</Link>
          </div>
        </div>
      </div></section>
    </main>
    <footer className={site.footer}><div className={site.footerInner}><strong>TOHIRE TRADING MOROCCO SARL</strong><p>{t.footer}</p><a href="mailto:contact@tohiretrading.com">contact@tohiretrading.com</a></div></footer>
  </div>;
}
