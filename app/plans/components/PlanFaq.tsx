import { ChevronDown } from "lucide-react";

import { planFaqs } from "../data/plans";

export function PlanFaq() {
  return (
    <section className="rounded-[7px] border border-[#dce2ea] bg-white">
      <div className="border-b border-[#e6e9ed] px-4 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
          FAQ
        </p>
        <h2 className="mt-1 text-[15px] font-semibold text-[#263241]">
          Billing questions
        </h2>
      </div>

      <div className="divide-y divide-[#edf0f3]">
        {planFaqs.map((faq) => (
          <details key={faq.question} className="group px-4 py-3">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13px] font-medium text-[#263241]">
              {faq.question}
              <ChevronDown
                size={14}
                className="shrink-0 text-[#9099a6] transition-transform group-open:rotate-180"
              />
            </summary>
            <p className="mt-2 text-[12px] leading-[1.6] text-[#687382]">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
