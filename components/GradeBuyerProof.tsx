import Link from "next/link";
import type { Lang } from "../lib/site-locales";
import styles from "./GradeBuyerProof.module.css";
import shared from "./TradingHome.module.css";

const companyProfile = "/docs/tohire-company-profile.pdf";
const email = "contact@tohiretrading.com";

const buyerCopy = {
  en: {
    proof: "Know who you’re buying from",
    profile: "Company profile (PDF)",
    kyc: "Request the KYC checklist",
    kycSubject: "KYC checklist request",
    location: "Casablanca, Morocco",
    quoteNote: "Send your request here without creating an account.",
    question: "Ask us a question",
    occTitle: "Before you buy OCC",
    occFaq: [
      ["What can I check before ordering?", "Ask about the available lot, bale photos and packing. If your mill has limits on moisture or non-paper material, include them in your request so we can check them for that lot."],
      ["What do you need to work out a price?", "Start with the tonnage and named port. If you know your preferred Incoterm or loading window, add them. The form already has OCC selected."],
    ],
    next: "Have a tonnage and destination port?",
  },
  fr: {
    proof: "Vérifiez à qui vous achetez",
    profile: "Présentation TOHIRE (PDF)",
    kyc: "Demander la liste KYC",
    kycSubject: "Demande de liste KYC",
    location: "Casablanca, Maroc",
    quoteNote: "Envoyez votre demande ici, sans créer de compte.",
    question: "Nous poser une question",
    occTitle: "Avant d’acheter du carton OCC",
    occFaq: [
      ["Que puis-je vérifier avant de commander ?", "Demandez la disponibilité du lot, des photos des balles et le détail du conditionnement. Si votre papeterie fixe des limites d’humidité ou de matières non papetières, précisez-les pour qu’on puisse les vérifier pour ce lot."],
      ["Que faut-il pour obtenir un prix ?", "Indiquez d’abord le tonnage et le port souhaité. Ajoutez l’Incoterm ou la période de chargement si vous les connaissez. Le formulaire présélectionne déjà l’OCC."],
    ],
    next: "Vous connaissez le tonnage et le port de destination ?",
  },
  ar: {
    proof: "تعرّف على شركة TOHIRE",
    profile: "نبذة عن الشركة (PDF)",
    kyc: "اطلب قائمة وثائق الشركة",
    kycSubject: "طلب قائمة وثائق الشركة",
    location: "الدار البيضاء، المغرب",
    quoteNote: "أرسل طلبك من هنا دون إنشاء حساب.",
    question: "اطرح سؤالاً",
    occTitle: "قبل شراء كرتون OCC",
    occFaq: [
      ["ما الذي يمكنني التحقق منه قبل الطلب؟", "اسأل عن الكمية المتاحة واطلب صور البالات وتفاصيل التعبئة. إذا كان مصنعك يحدد نسبة للرطوبة أو للمواد غير الورقية، اذكرها في طلبك لنتحقق منها لكل شحنة."],
      ["ماذا أحتاج للحصول على سعر؟", "اذكر الكمية بالطن والميناء المطلوب. إذا كنت تعرف شروط التسليم أو موعد التحميل المفضل، أضفها إلى طلبك. تم اختيار كرتون OCC مسبقاً في النموذج."],
    ],
    next: "هل تعرف الكمية وميناء الوصول؟",
  },
} as const;

export function GradeContactActions({ lang, quoteHref, quoteLabel, contactHref }: {
  lang: Lang; quoteHref: string; quoteLabel: string; contactHref: string;
}) {
  const copy = buyerCopy[lang];
  return <>
    <div className={styles.actions}>
      <Link className={shared.primary} href={quoteHref}>{quoteLabel}</Link>
      <Link className={styles.link} href={contactHref}>{copy.question}</Link>
    </div>
    <div className={styles.note}>{copy.quoteNote}</div>
    <aside className={styles.proof} aria-labelledby="grade-proof">
      <h2 id="grade-proof">{copy.proof}</h2>
      <p><bdi>TOHIRE TRADING MOROCCO SARL</bdi> · {copy.location}</p>
      <p><bdi dir="ltr">RC Casablanca 621339 · ICE 003451048000001</bdi></p>
      <div className={styles.resources}>
        <a className={styles.link} href={companyProfile}>{copy.profile}</a>
        <a className={styles.link} href={`mailto:${email}?subject=${encodeURIComponent(copy.kycSubject)}`}>{copy.kyc}</a>
      </div>
    </aside>
  </>;
}

export function OccBuyerQuestions({ lang, quoteHref, quoteLabel }: { lang: Lang; quoteHref: string; quoteLabel: string }) {
  const copy = buyerCopy[lang];
  return <section className={`${shared.section} ${styles.questions}`} aria-labelledby="occ-questions">
    <h2 id="occ-questions">{copy.occTitle}</h2>
    <div className={shared.millFaq}>
      {copy.occFaq.map(([question, answer]) => <details key={question}>
        <summary>{question}</summary>
        <p>{answer}</p>
      </details>)}
    </div>
    <div className={styles.next}>
      <strong>{copy.next}</strong>
      <Link className={shared.primary} href={quoteHref}>{quoteLabel}</Link>
    </div>
  </section>;
}
