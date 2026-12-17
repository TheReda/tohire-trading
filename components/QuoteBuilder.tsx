"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import s from "./BuyerDesk.module.css";

const labels = {
  en: {
    fields: "Shipment requirements", preview: "Your purchase brief", placeholder: "Fill in the required fields and generate your brief. Nothing is sent automatically.", required: "Choose the grade, enter your tonnage and add the named port. That’s enough to prepare a request.", optional: "Add shipment details (optional)", portMissing: "Enter a destination or named port.",
    grade: "Grade", tonnage: "Quantity (metric tonnes)", port: "Destination / named port", incoterm: "Preferred Incoterm", window: "Target loading window", cadence: "Order type", notes: "Mill requirements", otherGrade: "Other / mill specification", gradePrompt: "Select a grade", undecided: "To be discussed", one: "Trial lot", regular: "Recurring order", spot: "Spot purchase", portHint: "e.g. Gemlik, Türkiye", windowHint: "e.g. first half of March", notesHint: "Moisture limits, non-paper components, bale requirements, inspection or documents.",
    submit: "Generate my brief", subject: "Recovered paper quote request", email: "Open email to TOHIRE", copy: "Copy brief", download: "Download brief (.txt)", copied: "Brief copied.", notCopied: "Select and copy the text below, or download the brief.", changed: "Inputs changed. Generate the brief again to include your edits.", example: "Load example", exampleNote: "Illustrative only. It does not indicate stock, a price or a shipping offer.", terms: "This is a request, not a quote. We use your work email to reply to your request.", workEmail: "Work email", company: "Company (optional)", send: "Send my request to TOHIRE", sending: "Sending…", sent: "Your quote request was sent. We’ll reply by email.", sendError: "We couldn’t confirm the send. Try again, or open your email app.", exampleBlock: "Change the sample grade, tonnage or port before sending.", qtyNote: "For recurring orders, enter tonnes per month.",
    gradeNames: ["OCC · corrugated board", "NCC · new corrugated cuttings", "Mixed paper and board", "SOP · sorted office paper"], exampleWindow: "Next available sailing", exampleNotes: "Please confirm bale dimensions, moisture measurement method and loading photos.",
  },
  fr: {
    fields: "Détails de l’expédition", preview: "Votre demande d’achat", placeholder: "Renseignez les champs obligatoires et générez votre demande. Rien n’est envoyé automatiquement.", required: "La qualité, le tonnage et le port suffisent pour préparer votre demande.", optional: "Ajouter des détails d’expédition (facultatif)", portMissing: "Indiquez une destination ou un port.",
    grade: "Qualité", tonnage: "Quantité (tonnes métriques)", port: "Destination / port nommé", incoterm: "Incoterm souhaité", window: "Période de chargement", cadence: "Type d’achat", notes: "Exigences de la papeterie", otherGrade: "Autre / cahier des charges usine", gradePrompt: "Sélectionner une qualité", undecided: "À convenir", one: "Lot d’essai", regular: "Programme régulier", spot: "Achat ponctuel", portHint: "Ex. Gemlik, Turquie", windowHint: "Ex. première quinzaine de mars", notesHint: "Limites d’humidité, composants non papetiers, conditionnement des balles, inspection ou documents.",
    submit: "Générer ma demande", subject: "Demande de cotation papier de récupération", email: "Ouvrir un e-mail à TOHIRE", copy: "Copier la demande", download: "Télécharger (.txt)", copied: "Demande copiée.", notCopied: "Sélectionnez et copiez le texte ci-dessous, ou téléchargez la demande.", changed: "Vous avez modifié des champs. Générez à nouveau la demande pour inclure vos changements.", example: "Charger un exemple", exampleNote: "Exemple indicatif : ni stock, ni prix, ni offre de transport.", terms: "Ceci est une demande, pas une offre. Nous utilisons votre e-mail professionnel pour vous répondre.", workEmail: "E-mail professionnel", company: "Société (facultatif)", send: "Envoyer ma demande à TOHIRE", sending: "Envoi en cours…", sent: "Votre demande de cotation a été envoyée. Nous vous répondrons par e-mail.", sendError: "L’envoi n’a pas pu être confirmé. Réessayez ou ouvrez votre messagerie.", exampleBlock: "Modifiez la qualité, le tonnage ou le port de l’exemple avant d’envoyer.", qtyNote: "Pour un programme régulier, indiquez le tonnage mensuel.",
    gradeNames: ["OCC · carton ondulé", "NCC · chutes neuves de carton", "Papiers et cartons mélangés", "SOP · papiers de bureau triés"], exampleWindow: "Prochain départ disponible", exampleNotes: "Merci de confirmer les dimensions des balles, la méthode de mesure de l’humidité et les photos au chargement.",
  },
  ar: {
    fields: "تفاصيل الشحنة", preview: "طلب عرض السعر", placeholder: "املأ الحقول المطلوبة ثم اضغط على «إعداد الطلب». لن يرسل شيء تلقائيا.", required: "يكفي تحديد نوع المادة والكمية والميناء لإعداد طلبك.", optional: "أضف تفاصيل الشحنة (اختياري)", portMissing: "أدخل الوجهة أو اسم الميناء.",
    grade: "نوع المادة", tonnage: "الكمية (طن متري)", port: "الوجهة أو الميناء المحدد", incoterm: "شروط التسليم المفضلة (Incoterm)", window: "فترة التحميل المطلوبة", cadence: "نوع الطلب", notes: "متطلبات المصنع", otherGrade: "نوع آخر / حسب مواصفات المصنع", gradePrompt: "اختر نوع المادة", undecided: "يحدد لاحقا", one: "شحنة تجريبية", regular: "طلب منتظم", spot: "طلب لمرة واحدة", portHint: "مثال: غمليك، تركيا", windowHint: "مثال: النصف الأول من مارس", notesHint: "حدود الرطوبة والشوائب، طريقة تجهيز البالات، الفحص أو الوثائق.",
    submit: "إعداد الطلب", subject: "طلب عرض سعر للورق المسترجع", email: "فتح رسالة إلى TOHIRE", copy: "نسخ الطلب", download: "تنزيل الطلب (.txt)", copied: "تم نسخ الطلب.", notCopied: "حدد النص وانسخه أو نزّل الطلب.", changed: "تم تعديل البيانات. أعد إعداد الطلب لتضمين التعديلات.", example: "تعبئة مثال", exampleNote: "هذا مثال للتوضيح، وليس بضاعة متاحة أو عرض سعر أو شحن.", terms: "هذا طلب وليس عرض سعر. نستخدم بريدك الإلكتروني للعمل للرد على طلبك.", workEmail: "البريد الإلكتروني للعمل", company: "الشركة (اختياري)", send: "أرسل طلبي إلى TOHIRE", sending: "جارٍ الإرسال…", sent: "تم إرسال طلب عرض السعر. سنرد عليك عبر البريد الإلكتروني.", sendError: "لم نتمكن من تأكيد الإرسال. حاول مرة أخرى أو افتح بريدك الإلكتروني.", exampleBlock: "غيّر نوع المادة أو الكمية أو الميناء في المثال قبل الإرسال.", qtyNote: "للطلبات المنتظمة، اذكر الكمية الشهرية.",
    gradeNames: ["OCC · كرتون مموج مستعمل", "NCC · قصاصات كرتون جديدة", "ورق وكرتون مختلط", "SOP · ورق مكاتب مفروز"], exampleWindow: "أقرب موعد شحن متاح", exampleNotes: "يرجى تأكيد مقاسات البالات وطريقة قياس الرطوبة وإمكانية توفير صور التحميل.",
  },
};
const grades = ["occ", "ncc", "mixed", "sop", "other"];

export default function QuoteBuilder({ lang }: { lang: keyof typeof labels }) {
  const t = labels[lang];
  const form = useRef<HTMLFormElement>(null);
  const output = useRef<HTMLTextAreaElement>(null);
  const optional = useRef<HTMLDetailsElement>(null);
  const [brief, setBrief] = useState("");
  const [shipment, setShipment] = useState({ grade: "", qty: "", port: "" });
  const [lastSent, setLastSent] = useState("");
  const [delivery, setDelivery] = useState<"idle" | "sending" | "error">("idle");
  const sendingLock = useRef(false);
  const sample = useRef<{ grade: string; tonnage: string; port: string } | null>(null);
  const [stale, setStale] = useState(false);
  const [example, setExample] = useState(false);
  const [notice, setNotice] = useState("");
  const [download, setDownload] = useState("");

  useEffect(() => {
    const choice = new URLSearchParams(window.location.search).get("grade") || "";
    const field = form.current?.elements.namedItem("grade");
    if (choice && grades.includes(choice) && field instanceof HTMLSelectElement && !field.value) field.value = choice;
  }, []);
  useEffect(() => {
    if (!brief || stale) return;
    const url = URL.createObjectURL(new Blob([brief + "\r\n"], { type: "text/plain;charset=utf-8" }));
    setDownload(url);
    return () => URL.revokeObjectURL(url);
  }, [brief, stale]);

  function generate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const v = new FormData(e.currentTarget);
    const read = (key: string) => String(v.get(key) || "").trim();
    const port = e.currentTarget.elements.namedItem("port");
    if (!read("port") && port instanceof HTMLInputElement) {
      port.setCustomValidity(t.portMissing);
      port.reportValidity();
      return;
    }
    const g = grades.indexOf(read("grade"));
    if (g < 0) return;
    const kind = read("cadence");
    const unit = kind === "regular" ? (lang === "ar" ? "طن/شهر" : lang === "fr" ? "t/mois" : "t/month") : lang === "ar" ? "طن" : "t";
    const summary = { grade: t.gradeNames[g] || t.otherGrade, qty: `${read("tonnage")} ${unit}`, port: read("port") };
    const lines = [
      [t.grade, summary.grade],
      [t.cadence, kind === "trial" ? t.one : kind === "regular" ? t.regular : kind === "spot" ? t.spot : ""],
      [t.tonnage, summary.qty],
      [t.port, summary.port], [t.incoterm, read("incoterm") || t.undecided],
      [t.window, read("window")], [t.notes, read("notes")],
    ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`);
    setBrief([t.subject, ...lines].join("\r\n"));
    setShipment(summary);
    const currentSample = sample.current;
    setExample(Boolean(currentSample && currentSample.grade === read("grade") && Number(currentSample.tonnage) === Number(read("tonnage")) && currentSample.port === read("port")));
    setStale(false);
    setDelivery("idle");
    setNotice("");
    requestAnimationFrame(() => output.current?.focus());
  }

  function loadExample() {
    if (!form.current) return;
    const values = { grade: "occ", cadence: "trial", tonnage: "100", port: t.portHint.replace(/^(e\.g\.|Ex\.|مثال:)\s*/, ""), incoterm: "CFR", window: t.exampleWindow, notes: t.exampleNotes };
    for (const [key, value] of Object.entries(values)) {
      const field = form.current.elements.namedItem(key);
      if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity("");
        field.value = value;
      }
    }
    sample.current = values;
    if (optional.current) optional.current.open = true;
    setExample(true);
    setStale(Boolean(brief));
    setNotice("");
  }

  async function copy() {
    try { await navigator.clipboard.writeText(brief); setNotice(t.copied); }
    catch { output.current?.select(); setNotice(t.notCopied); }
  }
  const ready = Boolean(brief && !stale);
  const sent = Boolean(brief && brief === lastSent);

  async function sendQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || sent || example || sendingLock.current) return;
    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email") || "").trim();
    if (!email) return;
    const payload = {
      source: "quote", intent: "buy", email,
      company: String(fields.get("company") || "").trim(),
      website_reference: String(fields.get("website_reference") || ""),
      ...shipment, message: brief,
    };
    sendingLock.current = true;
    setDelivery("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || (await response.json()).ok !== true) throw new Error("Unconfirmed send");
      setLastSent(brief);
      setDelivery("idle");
    } catch {
      setDelivery("error");
    } finally {
      sendingLock.current = false;
    }
  }
  return <div className={s.workspace}>
    <form ref={form} className={s.fields} onSubmit={generate} onInput={event => {
      if (event.target instanceof HTMLInputElement) event.target.setCustomValidity("");
      if (brief) setStale(true);
      setNotice("");
    }}>
      <fieldset disabled={delivery === "sending"}>
      <h2>{t.fields}</h2><p>{t.required}</p>
      <div className={s.inputs}>
        <label>{t.grade} *<select name="grade" required defaultValue=""><option value="" disabled>{t.gradePrompt}</option>{grades.map((g,i) => <option key={g} value={g}>{t.gradeNames[i] || t.otherGrade}</option>)}</select></label>
        <label>{t.tonnage} *<input name="tonnage" type="number" dir="ltr" inputMode="decimal" min="0.1" max="1000000" step="0.1" aria-describedby="quote-quantity-hint" required/><small id="quote-quantity-hint">{t.qtyNote}</small></label>
        <label>{t.port} *<input name="port" required maxLength={100} placeholder={t.portHint}/></label>
      </div>
      <details ref={optional} className={s.optional}>
        <summary>{t.optional}</summary>
        <div className={s.inputs}>
          <label>{t.incoterm}<select name="incoterm" defaultValue=""><option value="">{t.undecided}</option><option>FOB</option><option>CFR</option><option>CIF</option><option>FCA</option></select></label>
          <label>{t.cadence}<select name="cadence" defaultValue=""><option value="">{t.undecided}</option><option value="trial">{t.one}</option><option value="regular">{t.regular}</option><option value="spot">{t.spot}</option></select></label>
          <label>{t.window}<input name="window" maxLength={100} placeholder={t.windowHint}/></label>
          <label className={s.full}>{t.notes}<textarea name="notes" maxLength={350} rows={3} placeholder={t.notesHint} /></label>
        </div>
      </details>
      <div className={s.controls}><button className={s.mainButton} type="submit">{t.submit}</button><button className={s.quietButton} type="button" onClick={loadExample}>{t.example}</button></div>
      {example && <p className={s.hint} role="status">{t.exampleNote}</p>}
      </fieldset>
    </form>
    <section aria-labelledby="quote-output" className={s.output}>
      <h2 id="quote-output">{t.preview}</h2>
      {!brief && <p>{t.placeholder}</p>}
      {brief && <><textarea ref={output} aria-labelledby="quote-output" rows={9} readOnly value={brief}/>{stale && <p role="status">{t.changed}</p>}</>}
      <form className={s.delivery} hidden={!ready || sent || example} onSubmit={sendQuote} aria-busy={delivery === "sending"}>
        <div hidden><label>Website reference<input name="website_reference" tabIndex={-1} autoComplete="off" /></label></div>
        <fieldset disabled={delivery === "sending"}>
          <div className={s.inputs}>
            <label>{t.workEmail} *<input name="email" type="email" dir="ltr" autoComplete="email" maxLength={254} required /></label>
            <label>{t.company}<input name="company" autoComplete="organization" maxLength={160} /></label>
          </div>
          <button className={s.mainButton} type="submit">{delivery === "sending" ? t.sending : t.send}</button>
        </fieldset>
      </form>
      <div role="status" aria-live="polite">
        {sent && ready && <p className={s.sent}>{t.sent}</p>}
        {delivery === "error" && ready && !sent && <p>{t.sendError}</p>}
        {ready && example && <p>{t.exampleBlock}</p>}
      </div>
      {ready && <>
        <div className={s.controls}>
          {!sent && !example && delivery !== "sending" && <a className={s.quietButton} href={`mailto:contact@tohiretrading.com?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(brief)}`}>{t.email}</a>}
          <button className={s.quietButton} type="button" onClick={copy}>{t.copy}</button>
          {download && <a className={s.quietButton} href={download} download="tohire-rfq.txt">{t.download}</a>}
        </div>
        <p aria-live="polite">{notice}</p>
      </>}
      <p className={s.hint}>{t.terms}</p>
    </section>
  </div>;
}
