import type { ReactNode } from "react";

import { siteInfo } from "@/app/legal/siteInfo";
import { PublicFooter } from "./PublicFooter";
import { PublicHeader } from "./PublicHeader";

export function LegalDocument({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f8fa] text-[#172033]">
      <PublicHeader />

      <main className="mx-auto w-full max-w-[780px] flex-1 px-5 py-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">Legal</p>
        <h1 className="mt-1 text-[26px] font-semibold text-[#18212f]">{title}</h1>
        <p className="mt-1 text-[12px] text-[#9099a6]">Last updated: {siteInfo.legalLastUpdated}</p>

        <article className="mt-6 space-y-6 rounded-[7px] border border-[#dce2ea] bg-white px-6 py-7 text-[14px] leading-[1.7] text-[#3d4a5c]">
          <div className="space-y-3">{intro}</div>
          {children}
        </article>
      </main>

      <PublicFooter />
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-[16px] font-semibold text-[#18212f]">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export function ContactEmail() {
  return (
    <a href={`mailto:${siteInfo.contactEmail}`} className="font-medium text-[#c96a00] hover:underline">
      {siteInfo.contactEmail}
    </a>
  );
}
