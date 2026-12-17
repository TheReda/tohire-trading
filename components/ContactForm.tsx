"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

const strings = {
  en: { intent: "I want to", choose: "Select", buy: "Buy material", sell: "Sell material", other: "Other enquiry", name: "Name", company: "Company", email: "Work email", material: "Material / grade", qty: "Quantity", port: "Loading location or destination port", message: "Your specifications, timing or questions", send: "Send enquiry", sending: "Sending…", success: "Thanks. Your enquiry has been sent.", error: "Your enquiry could not be sent. Please try again or email us directly.", emailUs: "Email TOHIRE", usage: "We use these details to reply to your enquiry." },
  fr: { intent: "Je souhaite", choose: "Sélectionner", buy: "Acheter une matière", sell: "Vendre une matière", other: "Autre demande", name: "Nom", company: "Société", email: "E-mail professionnel", material: "Matière / qualité", qty: "Quantité", port: "Lieu de chargement ou port de destination", message: "Spécifications, délais ou questions", send: "Envoyer la demande", sending: "Envoi en cours…", success: "Merci, votre demande a été envoyée.", error: "Votre demande n’a pas pu être envoyée. Réessayez ou écrivez-nous directement.", emailUs: "Écrire à TOHIRE", usage: "Ces informations servent à répondre à votre demande." },
  ar: { intent: "أرغب في", choose: "اختر", buy: "شراء مادة", sell: "بيع مادة", other: "استفسار آخر", name: "الاسم", company: "الشركة", email: "البريد الإلكتروني للعمل", material: "المادة أو النوع", qty: "الكمية", port: "مكان التحميل أو ميناء الوصول", message: "المواصفات أو الموعد أو سؤالك", send: "إرسال الطلب", sending: "جارٍ الإرسال…", success: "شكرا، تم إرسال طلبك.", error: "لم يتم إرسال طلبك. حاول مرة أخرى أو راسلنا مباشرة.", emailUs: "راسل TOHIRE", usage: "نستخدم هذه المعلومات للرد على طلبك." }
};
const field = "mt-1 min-h-11 w-full rounded-md border border-[var(--form-border)] bg-[var(--form-bg)] px-3 py-2 text-base text-[var(--form-text)] placeholder:text-[var(--form-placeholder)] focus:outline focus:outline-2 focus:outline-[var(--form-focus)]";

export default function ContactForm({ lang = "en" }: { lang?: keyof typeof strings }) {
  const t = strings[lang];
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const intent = params.get("intent");
    const grade = params.get("grade");
    const select = formRef.current?.elements.namedItem("intent");
    const material = formRef.current?.elements.namedItem("material");
    if ((intent === "buy" || intent === "sell") && select instanceof HTMLSelectElement && !select.value) select.value = intent;
    if (grade && material instanceof HTMLInputElement && !material.value) material.value = grade.slice(0, 160);
  }, []);
  const [fallback, setFallback] = useState("mailto:contact@tohiretrading.com");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!response.ok || !(await response.json()).ok) throw new Error();
      form.reset();
      setStatus("success");
    } catch {
      const labels = [t.intent, t.name, t.company, t.email, t.material, t.qty, t.port, t.message];
      const keys = ["intent", "name", "company", "email", "material", "qty", "port", "message"] as const;
      const intents = { buy: t.buy, sell: t.sell, other: t.other };
      const body = keys.map((key, i) => {
        const raw = String(input[key] || "");
        const value = key === "intent" ? (intents[raw as keyof typeof intents] || raw) : raw;
        return value ? `${labels[i]}: ${value}` : "";
      }).filter(Boolean).join("\n");
      setFallback(`mailto:contact@tohiretrading.com?subject=${encodeURIComponent(lang === "ar" ? "استفسار تجاري إلى TOHIRE" : lang === "fr" ? "Demande commerciale TOHIRE" : "TOHIRE trade enquiry")}&body=${encodeURIComponent(body)}`);
      setStatus("error");
    }
  }

  return (
    <form ref={formRef} onSubmit={submit} className="grid gap-4 text-sm font-medium text-[var(--form-text)]" aria-busy={status === "sending"}>
      <div hidden><label>Website reference<input name="website_reference" tabIndex={-1} autoComplete="off" /></label></div>
      <label>{t.intent}
        <select className={field} name="intent" required defaultValue="">
          <option value="" disabled>{t.choose}</option>
          <option value="buy">{t.buy}</option><option value="sell">{t.sell}</option><option value="other">{t.other}</option>
        </select>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>{t.name} <span aria-hidden="true">*</span><input name="name" autoComplete="name" className={field} required maxLength={120} /></label>
        <label>{t.company}<input name="company" autoComplete="organization" className={field} maxLength={160} /></label>
      </div>
      <label>{t.email} <span aria-hidden="true">*</span><input type="email" name="email" dir="ltr" autoComplete="email" className={field} required maxLength={254} /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label>{t.material}<input name="material" className={field} placeholder="OCC, NCC…" maxLength={160} /></label>
        <label>{t.qty}<input name="qty" className={field} placeholder={lang === "ar" ? "500 طن" : "500 t"} maxLength={100} /></label>
      </div>
      <label>{t.port}<input name="port" className={field} maxLength={150} /></label>
      <label>{t.message} <span aria-hidden="true">*</span><textarea name="message" rows={4} className={field} required maxLength={3000} /></label>
      <button type="submit" disabled={status === "sending"} className="min-h-11 justify-self-start rounded-md bg-[var(--form-action)] px-5 py-2 text-base font-semibold text-[var(--form-action-text)] hover:bg-[var(--form-action-hover)] disabled:opacity-65">{status === "sending" ? t.sending : t.send}</button>
      <p className="text-sm font-normal text-[var(--form-muted)]">{t.usage}</p>
      <div aria-live="polite">
        {status === "success" && <p>{t.success}</p>}
        {status === "error" && <p>{t.error} <a className="underline" href={fallback}>{t.emailUs}</a></p>}
      </div>
    </form>
  );
}
