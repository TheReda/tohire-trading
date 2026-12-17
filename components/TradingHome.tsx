import Image from "next/image";
import Link from "next/link";
import ContactForm from "./ContactForm";
import EnquiryLink from "./EnquiryLink";
import AnalyticsConsent from "./AnalyticsConsent";
import styles from "./TradingHome.module.css";
import { buyerUrls } from "./BuyerDesk";

const email = "contact@tohiretrading.com";
const phone = "+31621939420";
const whatsapp = "https://wa.me/31621939420";
const grades = [
  { image: "occ.jpg", code: "1.05", short: "OCC", en: "Old corrugated containers", fr: "Cartons ondulés usagés", enPath: "/en/occ", frPath: "/fr/occ-carton-maroc" },
  { image: "shavings.jpg", code: "4.01", short: "NCC", en: "New corrugated cuttings", fr: "Chutes neuves de carton ondulé", enPath: "/en/shavings-ncc", frPath: "/fr/chutes-carton-ncc" },
  { image: "mixed.jpg", code: "1.02", short: "", en: "Sorted mixed paper and board", fr: "Papiers et cartons mélangés triés", enPath: "/en/mixed-paper", frPath: "/fr/papiers-melanges" },
  { image: "sop.jpg", code: "2.05", short: "SOP", en: "Sorted office paper", fr: "Papiers de bureau triés", enPath: "/en/sop-office-paper", frPath: "/fr/papiers-bureau-tries" },
];

export default function TradingHome({ lang }: { lang: "en" | "fr" }) {
  const fr = lang === "fr";
  const home = fr ? "/fr" : "/";
  const millPage = fr ? "/fr/achat-papier-recycle-maroc" : "/en/wastepaper-morocco";
  const steps = fr ? [
    ["Sourcing", "Préparateurs, collecteurs et industriels : partagez votre qualité, votre volume et votre lieu de chargement."],
    ["Qualité", "Nous convenons des spécifications, du conditionnement et des contrôles nécessaires avant l’expédition."],
    ["Export", "Nous coordonnons le transport et la documentation, selon les Incoterms convenus : FOB, CFR ou CIF."],
  ] : [
    ["Sourcing", "Recyclers, collectors and industrial suppliers: share your grade, volume and loading location."],
    ["Quality", "We agree on specifications, packing and any required checks before shipment."],
    ["Export", "We coordinate freight and shipping documents under the agreed Incoterm: FOB, CFR or CIF."],
  ];
  return (
    <div className={styles.site} lang={lang}>
      <a className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-white text-black p-3" href="#main">{fr ? "Aller au contenu" : "Skip to content"}</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link className={styles.brand} href={home}>
            <span className={styles.mark} aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M7 13 18 7l11 6-11 6-11-6Zm0 6 11 6 11-6M7 25l11 6 11-6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
            <span><strong>TOHIRE</strong><small>TRADING MOROCCO</small></span>
          </Link>
          <nav className={styles.nav} aria-label={fr ? "Navigation principale" : "Main navigation"}>
            <a href="#materials">{fr ? "Matières" : "Materials"}</a>
            <Link href={buyerUrls[lang]}>{fr ? "Espace acheteurs" : "Buyer desk"}</Link>
            <a href="#resources">{fr ? "Ressources" : "Resources"}</a>
          </nav>
          <div className={styles.headerActions}>
            <Link className={styles.language} href={fr ? "/" : "/fr"} hrefLang={fr ? "en" : "fr"} lang={fr ? "en" : "fr"} aria-label={fr ? "Read in English" : "Lire en français"}>{fr ? "EN" : "FR"}</Link>
            <a className={styles.headerContact} href="#contact">Contact</a>
          </div>
        </div>
      </header>
      <main id="main">
        <section className={styles.hero} id="top">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{fr ? "Casablanca, Maroc · Négoce B2B" : "Casablanca, Morocco · B2B trading"}</p>
              <h1>{fr ? "Papiers et cartons récupérés, du Maroc à l’international." : "Recovered paper trading, from Morocco to global markets."}</h1>
              <p>{fr ? "TOHIRE relie les fournisseurs de matières recyclables aux papeteries. Nous coordonnons le sourcing, la qualité et l’expédition, du chargement à la livraison." : "TOHIRE connects recovered paper suppliers with paper mills. We coordinate sourcing, quality and shipping, from loading through delivery."}</p>
              <div className={styles.actions}>
                <Link className={styles.primary} href={buyerUrls[lang]}>{fr ? "Préparer ma cotation" : "Build a quote request"}</Link>
                <a className={styles.secondary} href="#sell">{fr ? "Je veux vendre" : "I want to sell"}</a>
              </div>
            </div>
            <figure className={styles.heroPhoto}>
              <Image src="/images/grades/occ.jpg" alt={fr ? "Balles de cartons ondulés récupérés" : "Bales of recovered corrugated cardboard"} fill priority sizes="(max-width: 820px) 100vw, 45vw" />
              <figcaption>{fr ? "Carton ondulé récupéré · OCC" : "Recovered corrugated board · OCC"}</figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.buyerBand} aria-label={fr ? "Espace acheteurs" : "Buyer desk"}>
          <div className={styles.buyerBandInner}>
            <div><p className={styles.kicker}>{fr ? "Conçu pour les papeteries" : "Built for paper mills"}</p>
              <h2>{fr ? "Du besoin usine à une demande chiffrable." : "Turn mill requirements into a quote-ready brief."}</h2>
              <p>{fr ? "Qualité, tonnage, port, Incoterm et critères d’acceptation. Préparez et partagez votre demande sans créer de compte." : "Grade, tonnage, port, Incoterm and acceptance criteria. Build and share your request without an account."}</p></div>
            <Link className={styles.headerContact} href={buyerUrls[lang]}>{fr ? "Ouvrir l’espace acheteurs" : "Open the buyer desk"} <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className={styles.section} id="materials">
          <p className={styles.kicker}>{fr ? "Notre spécialité" : "Our core business"}</p>
          <h2>{fr ? "Papiers et cartons à recycler" : "Recovered paper grades"}</h2>
          <p className={styles.intro}>{fr ? "Les qualités ci-dessous sont référencées selon EN 643. Les spécifications et la disponibilité se confirment pour chaque lot. Plastiques et métaux non dangereux sur demande." : "The grades below use EN 643 references. Specifications and availability are confirmed for each lot. Non-hazardous plastics and metals are available on request."}</p>
          <div className={styles.grades}>
            {grades.map(({ image, code, short, en, fr: frName, enPath, frPath }) => (
              <article className={styles.grade} key={code}>
                <div className={styles.gradePhoto}><Image src={"/images/grades/" + image} alt="" fill sizes="(max-width: 490px) 95vw, (max-width: 820px) 48vw, 24vw" /></div>
                <div className={styles.gradeCopy}>
                  <p className={styles.tag}>EN 643 · {code}{short ? " · " + short : ""}</p>
                  <h3>{fr ? frName : en}</h3>
                  <Link href={fr ? frPath : enPath}>
                    {fr ? "Voir la fiche" : "Grade details"}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.services} id="solutions">
          <div className={styles.section}>
            <p className={styles.kicker}>{fr ? "De la source à la papeterie" : "From source to mill"}</p>
            <h2>{fr ? "Ce que nous prenons en charge" : "What we handle"}</h2>
            <div className={styles.steps}>{steps.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
          </div>
        </section>

        <section className={styles.section} id="contact">
          <div className={styles.contactGrid}>
            <div>
              <p className={styles.kicker}>{fr ? "Parlons de votre prochain lot" : "Let’s talk about your next shipment"}</p>
              <h2>{fr ? "Une offre ou un besoin ?" : "Have a lot to sell or a grade to source?"}</h2>
              <div className={styles.path} id="buy"><strong>{fr ? "Pour les papeteries et acheteurs" : "For mills and buyers"}</strong><p>{fr ? "Indiquez la qualité recherchée, le tonnage et le port de destination." : "Tell us the grade, tonnage and destination port you need."}</p><Link href={buyerUrls[lang]}>{fr ? "Préparer ma demande d’achat" : "Build a purchase brief"}</Link><br /><Link href={millPage}>{fr ? "Approvisionnement des papeteries" : "Sourcing guide for mills"}</Link></div>
              <div className={styles.path} id="sell"><strong>{fr ? "Pour les fournisseurs" : "For suppliers"}</strong><p>{fr ? "Indiquez la qualité, le volume disponible et le lieu de chargement." : "Tell us the grade, available volume and loading location."}</p><EnquiryLink intent="sell">{fr ? "Présenter mon lot" : "Tell us about my lot"}</EnquiryLink></div>
              <div className={styles.direct}><a href={`mailto:${email}`}>{email}</a><a href={`tel:${phone}`}>+31 6 21 93 94 20</a><a href={whatsapp}>WhatsApp</a></div>
            </div>
            <div id="inquiry" className={styles.form}><h3>{fr ? "Votre demande" : "Your enquiry"}</h3><ContactForm lang={lang} /></div>
          </div>
        </section>

        <section className={styles.resources} id="resources">
          <div className={styles.section}>
            <h2>{fr ? "Ressources" : "Resources"}</h2>
            <div className={styles.resourceLinks}>
              <a href="/docs/tohire-company-profile.pdf">{fr ? "Présentation de TOHIRE (PDF)" : "TOHIRE company profile (PDF)"}</a>
              <a href="/docs/en643.pdf">{fr ? "Guide EN 643 (PDF)" : "EN 643 guide (PDF)"}</a>
              <a href={`mailto:${email}?subject=${encodeURIComponent(fr ? "Demande de dossier KYC" : "KYC checklist request")}`}>{fr ? "Demander la liste KYC par e-mail" : "Request the KYC checklist by email"}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div><strong>TOHIRE TRADING MOROCCO SARL</strong><p>Casablanca, {fr ? "Maroc" : "Morocco"}</p></div>
          <div><p>RC Casablanca 621339</p><p>ICE 003451048000001</p></div>
          <div><a href={`mailto:${email}`}>{email}</a><p>© {new Date().getFullYear()} TOHIRE</p></div>
        </div>
      </footer>
      <AnalyticsConsent lang={lang} />
    </div>
  );
}
