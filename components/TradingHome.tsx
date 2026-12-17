import Image from "next/image";
import Link from "next/link";
import ContactForm from "./ContactForm";
import EnquiryLink from "./EnquiryLink";
import AnalyticsConsent from "./AnalyticsConsent";
import { buyerUrls } from "./BuyerDesk";
import s from "./TradingHome.module.css";
import h from "./TradingHomeEditorial.module.css";

const email = "contact@tohiretrading.com";
const phone = "+31621939420";
const grades = [
  { image: "occ", code: "1.05", short: "OCC", en: "Recovered corrugated", fr: "Carton ondulé récupéré", enPath: "/en/occ", frPath: "/fr/occ-carton-maroc" },
  { image: "ncc", code: "4.01", short: "NCC", en: "New corrugated cuttings", fr: "Chutes neuves de carton", enPath: "/en/shavings-ncc", frPath: "/fr/chutes-carton-ncc" },
  { image: "mixed", code: "1.02", short: "", en: "Sorted mixed paper", fr: "Papiers et cartons mélangés", enPath: "/en/mixed-paper", frPath: "/fr/papiers-melanges" },
  { image: "sop", code: "2.05", short: "SOP", en: "Sorted office paper", fr: "Papiers de bureau triés", enPath: "/en/sop-office-paper", frPath: "/fr/papiers-bureau-tries" },
];

function Arrow() {
  return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export default function TradingHome({ lang }: { lang: "en" | "fr" }) {
  const fr = lang === "fr";
  const home = fr ? "/fr" : "/";
  const millPage = fr ? "/fr/achat-papier-recycle-maroc" : "/en/wastepaper-morocco";
  return <div className={`${s.site} ${h.home}`} lang={lang}>
    <a className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-white text-black p-3" href="#main">{fr ? "Aller au contenu" : "Skip to content"}</a>
    <header className={h.header}>
      <div className={h.bar}>
        <Link className={h.brand} href={home}>
          <svg viewBox="0 0 36 36" aria-hidden="true" fill="none"><path d="M5 12 18 5l13 7-13 7-13-7Zm0 7 13 7 13-7M5 26l13 7 13-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span><strong>TOHIRE</strong><small>TRADING MOROCCO</small></span>
        </Link>
        <nav aria-label={fr ? "Navigation principale" : "Main navigation"}><a href="#materials">{fr ? "Matières" : "Materials"}</a><Link href={millPage}>{fr ? "Papeteries" : "For mills"}</Link><a href="#contact">Contact</a></nav>
        <div className={h.headerActions}>
          <Link className={h.lang} href={fr ? "/" : "/fr"} hrefLang={fr ? "en" : "fr"} lang={fr ? "en" : "fr"} aria-label={fr ? "Read in English" : "Lire en français"}>{fr ? "EN" : "FR"}</Link>
          <Link className={h.headerQuote} href={buyerUrls[lang]}>{fr ? "Cotation" : "Get a quote"}</Link>
        </div>
      </div>
    </header>

    <main id="main">
      <section className={h.hero} id="top">
        <div className={h.heroCopy}>
          <p className={h.kicker}>{fr ? "Casablanca, Maroc · Négoce B2B" : "Casablanca, Morocco · B2B trading"}</p>
          <h1>{fr ? "Papiers et cartons récupérés." : "Recovered paper and board."}</h1>
          <p className={h.heroIntro}>{fr ? "Du sourcing au Maroc à la livraison aux papeteries. Nous coordonnons les spécifications, le transport et les documents export." : "From sourcing in Morocco to delivery to paper mills. We coordinate specifications, freight and export documents."}</p>
          <div className={h.actions}><Link className={h.primary} href={buyerUrls[lang]}>{fr ? "Préparer ma cotation" : "Build a quote request"} <Arrow /></Link><a className={h.textLink} href="#sell">{fr ? "Proposer un lot" : "Offer a lot"}</a></div>
        </div>
        <figure className={h.heroImage}>
          <Image src="/images/editorial/hero.webp" alt={fr ? "Illustration de balles de carton ondulé dans un entrepôt" : "Illustration of baled corrugated board in a warehouse"} fill priority sizes="(max-width: 790px) 100vw, (max-width: 1250px) 56vw, 700px" />
          <figcaption>{fr ? "Visuel d’illustration" : "Illustrative image"}</figcaption>
        </figure>
      </section>

      <section className={h.section} id="materials" aria-labelledby="materials-title">
        <div className={h.sectionHead}>
          <div><p className={h.kicker}>EN 643</p><h2 id="materials-title">{fr ? "Les matières que nous sourçons" : "The grades we source"}</h2></div>
          <Link className={h.textLink} href={millPage}>{fr ? "Guide pour les papeteries" : "Sourcing guide for mills"} <Arrow /></Link>
        </div>
        <div className={h.grid}>
          {grades.map(g => <Link className={h.card} key={g.code} href={fr ? g.frPath : g.enPath}>
            <div className={h.thumb}><Image src={`/images/editorial/${g.image}.webp`} alt="" fill sizes="(max-width: 790px) 48vw, (max-width: 1260px) 25vw, 295px" /></div>
            <div className={h.cardBody}><div><p>{g.short ? g.short + " · " : ""}{g.code}</p><h3>{g[lang]}</h3></div><span className={h.arrow} aria-hidden="true"><Arrow /></span></div>
          </Link>)}
        </div>
        <p className={h.caption}>{fr ? "Visuels d’illustration, pas des photos de lots disponibles. La disponibilité et les spécifications se confirment pour chaque lot." : "Illustrative images, not photos of available lots. Availability and specifications are confirmed lot by lot."}</p>
      </section>

      <section className={h.mill} aria-labelledby="mill-title">
        <div id="buy">
          <p className={h.kicker}>{fr ? "Pour les acheteurs" : "For buyers"}</p>
          <h2 id="mill-title">{fr ? "Une cotation commence par un besoin clair." : "A good quote starts with a clear brief."}</h2>
          <p>{fr ? "Qualité, tonnage, port, Incoterm. Composez une demande prête à partager, sans créer de compte." : "Grade, volume, port and Incoterm. Create a shareable purchase brief, without an account."}</p>
        </div>
        <Link href={buyerUrls[lang]} className={h.primary}>{fr ? "Ouvrir l’espace acheteurs" : "Open the buyer desk"} <Arrow /></Link>
      </section>

      <section className={`${h.section} ${h.contact}`} id="contact">
        <div>
          <p className={h.kicker}>Contact</p>
          <h2>{fr ? "Parlons de votre prochain lot." : "Let’s talk about your next shipment."}</h2>
          <p className={h.caption}>{fr ? "Pour proposer un lot ou poser une question, contactez-nous directement." : "Get in touch to offer a lot or ask a question."}</p>
          <div id="sell" className={s.path}>
            <strong>{fr ? "Vous êtes fournisseur ?" : "Are you a supplier?"}</strong>
            <p>{fr ? "Indiquez la qualité, le volume et le lieu de chargement." : "Tell us the grade, volume and loading location."}</p>
            <EnquiryLink intent="sell">{fr ? "Présenter mon lot" : "Tell us about my lot"}</EnquiryLink>
          </div>
          <div className={s.direct}><a href={`mailto:${email}`}>{email}</a><a href={`tel:${phone}`}>+31 6 21 93 94 20</a><a href="https://wa.me/31621939420">WhatsApp</a></div>
        </div>
        <div id="inquiry" className={s.form}><h3>{fr ? "Votre demande" : "Your enquiry"}</h3><ContactForm lang={lang} /></div>
      </section>
    </main>

    <footer className={h.footer} id="resources">
      <div className={h.footerInner}>
        <div><strong>TOHIRE TRADING MOROCCO SARL</strong><p>Casablanca, {fr ? "Maroc" : "Morocco"}</p><p>RC Casablanca 621339 · ICE 003451048000001</p></div>
        <div><strong>{fr ? "Ressources" : "Resources"}</strong><a href="/docs/tohire-company-profile.pdf">{fr ? "Présentation TOHIRE (PDF)" : "Company profile (PDF)"}</a><a href="/docs/en643.pdf">{fr ? "Guide EN 643 (PDF)" : "EN 643 guide (PDF)"}</a><a href={`mailto:${email}?subject=${encodeURIComponent(fr ? "Demande de dossier KYC" : "KYC checklist request")}`}>{fr ? "Demander la liste KYC" : "Request the KYC checklist"}</a></div>
        <div><strong>Contact</strong><a href={`mailto:${email}`}>{email}</a><p>© {new Date().getFullYear()} TOHIRE</p></div>
      </div>
    </footer>
    <AnalyticsConsent lang={lang} />
  </div>;
}
