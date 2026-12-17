"use client";
import type { ReactNode } from "react";

export default function EnquiryLink({ intent, children }: { intent: "buy" | "sell"; children: ReactNode }) {
  return <a href="#inquiry" onClick={() => {
    const select = document.querySelector<HTMLSelectElement>("#inquiry select[name='intent']");
    if (select) { select.value = intent; select.focus({ preventScroll: true }); }
  }}>{children}</a>;
}
