"use client";
import ContactForm from "../../components/ContactForm";

export default function ContactPage() {
  return (
    <main className="max-w-2xl mx-auto my-6 rounded-xl bg-[#f6f5ee] p-6 text-[#172d26]">
      <h1 className="text-3xl font-bold">Contact us</h1>
      <p className="mb-6 mt-2 text-[#405248]">Send us a message and we’ll get back to you shortly.</p>
      <ContactForm />
    </main>
  );
}
