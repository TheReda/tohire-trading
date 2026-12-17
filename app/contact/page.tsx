"use client";
import ContactForm from "../../components/ContactForm";

import ThemeToggle from "../../components/ThemeToggle";

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto my-6 rounded-xl bg-[var(--consent-bg)] p-6 text-[var(--form-text)]">
      <div className="flex items-center justify-between gap-3"><h1 className="text-3xl font-bold">Contact us</h1><ThemeToggle /></div>
      <p className="mb-6 mt-2 text-[var(--form-muted)]">Send us a message and we’ll get back to you shortly.</p>
      <ContactForm />
    </main>
  );
}
