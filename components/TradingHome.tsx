import Image from "next/image";
import Link from "next/link";
import ContactForm from "./ContactForm";
import EnquiryLink from "./EnquiryLink";
import AnalyticsConsent from "./AnalyticsConsent";
import { direction, homeUrls, millUrls, quoteUrls as buyerUrls, gradeUrls, type Lang } from "../lib/site-locales";
import LanguageSwitch from "./LanguageSwitch";
import DocumentLocale from "./DocumentLocale";
import s from "./TradingHome.module.css";
import h from "./TradingHomeEditorial.module.css";

const email = "contact@tohiretrading.com";
const phone = "+31621939420";
const grades = [
  { image: "occ", code: "1.05", short: "OCC", en: "Recovered corrugated", fr: "Carton ondulé récupéré", ar: "كرتون مموج مستعمل", urls: gradeUrls.occ },
  { image: "ncc", code: "4.01", short: "NCC", en: "New corrugated cuttings", fr: "Chutes neuves de carton", ar: "قصاصات كرتون جديدة", urls: gradeUrls.ncc },
  { image: "mixed", code: "1.02", short: "", en: "Sorted mixed paper", fr: "Papiers et cartons mélangés", ar: "ورق وكرتون مختلط", urls: gradeUrls.mixed },
  { image: "sop", code: "2.05", short: "SOP", en: "Sorted office paper", fr: "Papiers de bureau triés", ar: "ورق مكاتب مفروز", urls: gradeUrls.sop },
];

function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function TradingHome({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const ar = lang === "ar";
  const home = homeUrls[lang];
  const millPage = millUrls[lang];
  return <div className={`${s.site} ${h.home}`} lang={lang} dir={direction(lang)}>
    <DocumentLocale lang={lang} />
    <a className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-white text-black p-3" href="#main">{ar ? "انتقل إلى المحتوى" : fr ? "Aller au contenu" : "Skip to content"}</a>
    <header className={h.header}>
      <div className={h.bar}>
        <Link className={h.brand} href={home}>
          <svg viewBox="0 0 36 36" aria-hidden="true" fill="none"><path d="M5 12 18 5l13 7-13 7-13-7Zm0 7 13 7 13-7M5 26l13 7 13-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span dir="ltr"><strong>TOHIRE</strong><small>TRADING MOROCCO</small></span>
        </Link>
        <nav className={h.mainNav} aria-label={ar ? "القائمة الرئيسية" : fr ? "Navigation principale" : "Main navigation"}><a href="#materials">{ar ? "المواد" : fr ? "Matières" : "Materials"}</a><Link href={millPage}>{ar ? "لمصانع الورق" : fr ? "Papeteries" : "For mills"}</Link><a href="#contact">{ar ? "اتصل بنا" : "Contact"}</a></nav>
        <div className={h.headerActions}>
          <LanguageSwitch lang={lang} urls={homeUrls} />
          <Link className={h.headerQuote} href={buyerUrls[lang]}>{ar ? "عرض سعر" : fr ? "Cotation" : "Get a quote"}</Link>
        </div>
      </div>
    </header>

    <main id="main">
      <section className={h.hero} id="top">
        <div className={h.heroCopy}>
          <p className={h.kicker}>{ar ? "الدار البيضاء، المغرب · تجارة بالجملة" : fr ? "Casablanca, Maroc · Négoce B2B" : "Casablanca, Morocco · B2B trading"}</p>
          <h1>{ar ? "ورق وكرتون لإعادة التدوير" : fr ? "Papiers et cartons récupérés." : "Recovered paper and board."}</h1>
          <p className={h.heroIntro}>{ar ? "نوفر الورق والكرتون المسترجع من المغرب لمصانع الورق، وننسق المواصفات والشحن ووثائق التصدير." : fr ? "Du sourcing au Maroc à la livraison aux papeteries. Nous coordonnons les spécifications, le transport et les documents export." : "From sourcing in Morocco to delivery to paper mills. We coordinate specifications, freight and export documents."}</p>
          <div className={h.actions}><Link className={h.primary} href={buyerUrls[lang]}>{ar ? "اطلب عرض سعر" : fr ? "Demander une cotation" : "Request a quote"} <Arrow /></Link><a className={h.textLink} href="#sell">{ar ? "عرض كمية للبيع" : fr ? "Proposer un lot" : "Offer a lot"}</a></div>
        </div>
        <figure className={h.heroImage}>
          <Image src="/images/editorial/hero.webp" alt={ar ? "صورة توضيحية لبالات كرتون مموج في مستودع" : fr ? "Illustration de balles de carton ondulé dans un entrepôt" : "Illustration of baled corrugated board in a warehouse"} fill priority sizes="(max-width: 790px) 100vw, (max-width: 1250px) 56vw, 700px" />
          <figcaption>{ar ? "صورة توضيحية" : fr ? "Visuel d’illustration" : "Illustrative image"}</figcaption>
        </figure>
      </section>

      <section className={h.section} id="materials" aria-labelledby="materials-title">
        <div className={h.sectionHead}>
          <div><p className={h.kicker}>EN 643</p><h2 id="materials-title">{ar ? "المواد التي نوفرها" : fr ? "Les matières que nous sourçons" : "The grades we source"}</h2></div>
          <Link className={h.textLink} href={millPage}>{ar ? "دليل لمصانع الورق" : fr ? "Guide pour les papeteries" : "Sourcing guide for mills"} <Arrow /></Link>
        </div>
        <div className={h.grid}>
          {grades.map(g => <Link className={h.card} key={g.code} href={g.urls[lang]}>
            <div className={h.thumb}><Image src={`/images/editorial/${g.image}.webp`} alt="" fill sizes="(max-width: 790px) 48vw, (max-width: 1260px) 25vw, 295px" /></div>
            <div className={h.cardBody}><div><p><bdi dir="ltr">{g.short ? g.short + " · " : ""}{g.code}</bdi></p><h3>{g[lang]}</h3></div><span className={h.arrow} aria-hidden="true"><Arrow /></span></div>
          </Link>)}
        </div>
        <p className={h.caption}>{ar ? "الصور للتوضيح ولا تمثل بضاعة متاحة. نؤكد التوفر والمواصفات لكل شحنة." : fr ? "Visuels d’illustration, pas des photos de lots disponibles. La disponibilité et les spécifications se confirment pour chaque lot." : "Illustrative images, not photos of available lots. Availability and specifications are confirmed lot by lot."}</p>
      </section>

      <section className={h.mill} aria-labelledby="mill-title">
        <div id="buy">
          <p className={h.kicker}>{ar ? "للمشترين" : fr ? "Pour les acheteurs" : "For buyers"}</p>
          <h2 id="mill-title">{ar ? "اطلب عرض سعر بالمواصفات التي تحتاجها" : fr ? "Demandez un prix pour votre papeterie." : "Request a price for your mill."}</h2>
          <p>{ar ? "اختر نوع الورق وأدخل الكمية وميناء الوصول. راجع طلبك وأرسله من الموقع دون إنشاء حساب." : fr ? "Indiquez la qualité, le tonnage et le port de destination. Relisez puis envoyez votre demande depuis le site, sans créer de compte." : "Choose the grade, tonnage and destination port. Review and send your request directly from the site, without an account."}</p>
        </div>
        <Link href={buyerUrls[lang]} className={h.primary}>{ar ? "ابدأ طلبك" : fr ? "Commencer ma demande" : "Start my request"} <Arrow /></Link>
      </section>

      <section className={`${h.section} ${h.contact}`} id="contact">
        <div>
          <p className={h.kicker}>{ar ? "اتصل بنا" : "Contact"}</p>
          <h2>{ar ? "كيف يمكننا مساعدتك؟" : fr ? "Parlons de votre prochain lot." : "Let’s talk about your next shipment."}</h2>
          <p className={h.caption}>{ar ? "إذا كنت تريد عرض بضاعة للبيع أو لديك سؤال، تواصل معنا مباشرة." : fr ? "Pour proposer un lot ou poser une question, contactez-nous directement." : "Get in touch to offer a lot or ask a question."}</p>
          <div id="sell" className={s.path}>
            <strong>{ar ? "هل أنت مورد؟" : fr ? "Vous êtes fournisseur ?" : "Are you a supplier?"}</strong>
            <p>{ar ? "اذكر نوع المادة والكمية ومكان التحميل." : fr ? "Indiquez la qualité, le volume et le lieu de chargement." : "Tell us the grade, volume and loading location."}</p>
            <EnquiryLink intent="sell">{ar ? "عرض بضاعتي" : fr ? "Présenter mon lot" : "Tell us about my lot"}</EnquiryLink>
          </div>
          <div className={s.direct}><a href={`mailto:${email}`} dir="ltr">{email}</a><a href={`tel:${phone}`} dir="ltr">+31 6 21 93 94 20</a><a href="https://wa.me/31621939420">WhatsApp</a></div>
        </div>
        <div id="inquiry" className={s.form}><h3>{ar ? "طلبك" : fr ? "Votre demande" : "Your enquiry"}</h3><ContactForm lang={lang} /></div>
      </section>
    </main>

    <footer className={h.footer} id="resources">
      <div className={h.footerInner}>
        <div><strong>TOHIRE TRADING MOROCCO SARL</strong><p>{ar ? "الدار البيضاء، المغرب" : fr ? "Casablanca, Maroc" : "Casablanca, Morocco"}</p><p><bdi dir="ltr">RC Casablanca 621339 · ICE 003451048000001</bdi></p></div>
        <div><strong>{ar ? "معلومات ووثائق" : fr ? "Ressources" : "Resources"}</strong><a href="/docs/tohire-company-profile.pdf">{ar ? "نبذة عن TOHIRE (PDF)" : fr ? "Présentation TOHIRE (PDF)" : "Company profile (PDF)"}</a><a href="/docs/en643.pdf">{ar ? "دليل EN 643 (PDF)" : fr ? "Guide EN 643 (PDF)" : "EN 643 guide (PDF)"}</a><a href={`mailto:${email}?subject=${encodeURIComponent(ar ? "طلب قائمة وثائق التعريف بالشركة" : fr ? "Demande de dossier KYC" : "KYC checklist request")}`}>{ar ? "طلب قائمة وثائق التعريف بالشركة" : fr ? "Demander la liste KYC" : "Request the KYC checklist"}</a></div>
        <div><strong>{ar ? "اتصل بنا" : "Contact"}</strong><a href={`mailto:${email}`} dir="ltr">{email}</a><p>© {new Date().getFullYear()} TOHIRE</p></div>
      </div>
    </footer>
    <AnalyticsConsent lang={lang} />
  </div>;
}
