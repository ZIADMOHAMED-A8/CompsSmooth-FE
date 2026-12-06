import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Mail, ShieldCheck } from "lucide-react";

import { PublicFooter } from "@/app/components/public/PublicFooter";
import { PublicHeader } from "@/app/components/public/PublicHeader";
import { siteInfo } from "@/app/legal/siteInfo";
import { planPresentation } from "@/app/plans/data/plans";
import { PlanComparisonTable } from "@/app/plans/components/PlanComparisonTable";
import { PlanFaq } from "@/app/plans/components/PlanFaq";
import type { Plan } from "@/app/plans/types/plan.types";
import { getPublicPlans } from "./getPublicPlans";

export const metadata: Metadata = {
  title: "Pricing | CompSmooth",
  description:
    "CompSmooth plans and prices in USD: comparable sales, ARV and maximum allowable offer (MAO) for real estate investors and wholesalers. Billed monthly through Paddle; cancel any time.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    type: "website",
    siteName: "CompSmooth",
    url: "/pricing",
    title: "Pricing | CompSmooth",
    description: "CompSmooth plans and prices in USD, billed monthly through Paddle, our Merchant of Record.",
  },
};

const enterprisePlan: Plan = {
  id: "enterprise",
  plan: "ENTERPRISE",
  price: "Custom",
  monthly_request_limit: 50000,
};

export default async function PricingPage() {
  const plans = await getPublicPlans();
  const displayPlans = plans ? [...plans, enterprisePlan] : [];

  return (
    <div className="flex min-h-screen flex-col bg-[#f7f8fa] text-[#172033]">
      <PublicHeader />

      <main className="mx-auto w-full max-w-[1150px] flex-1 space-y-6 px-5 py-10">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">Pricing</p>
          <h1 className="mt-1 text-[28px] font-semibold text-[#18212f]">Simple plans for every deal flow</h1>
          <p className="mx-auto mt-2 max-w-[560px] text-[14px] text-[#687382]">
            Comparable sales, ARV, confidence and max allowable offer in seconds. Start free, upgrade when you need
            more volume, and cancel any time.
          </p>
        </div>

        {displayPlans.length === 0 ? (
          <div className="rounded-[6px] border border-[#dce2ea] bg-white p-6 text-center text-[14px] text-[#687382]">
            Pricing is temporarily unavailable. Please refresh, or email{" "}
            <a href={`mailto:${siteInfo.contactEmail}`} className="font-medium text-[#c96a00] hover:underline">
              {siteInfo.contactEmail}
            </a>
            .
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
              {displayPlans.map((plan) => (
                <PublicPlanCard key={plan.id} plan={plan} />
              ))}
            </div>

            <PlanComparisonTable
              plans={displayPlans.map((plan) => ({ tier: plan.plan, limit: plan.monthly_request_limit }))}
            />
          </>
        )}

        <PlanFaq />

        <div className="space-y-1.5 pb-2 text-center text-[12px] text-[#9099a6]">
          <p className="flex items-center justify-center gap-1.5">
            <ShieldCheck size={13} />
            Prices are in USD. Applicable taxes are calculated at checkout. Payments are processed securely by Paddle,
            our Merchant of Record.
          </p>
          <p>
            Paid plans renew automatically each month until cancelled, and come with a{" "}
            {siteInfo.refundWindowDays}-day money-back guarantee. See our{" "}
            <Link href="/terms" className="underline hover:text-[#c96a00]">Terms of Service</Link>,{" "}
            <Link href="/privacy" className="underline hover:text-[#c96a00]">Privacy Notice</Link> and{" "}
            <Link href="/refund" className="underline hover:text-[#c96a00]">Refund Policy</Link>.
          </p>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}

function PublicPlanCard({ plan }: { plan: Plan }) {
  const presentation = planPresentation[plan.plan];
  const price = plan.price.trim();
  const isNumericPrice = price !== "" && !isNaN(Number(price));

  return (
    <article className="relative flex flex-col rounded-[7px] border border-[#dce2ea] bg-white p-5">
      {presentation?.badge && (
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[3px] border border-[#1684bc] bg-white px-3 py-[3px] text-[11px] font-bold tracking-[0.04em] text-[#1684bc]">
          {presentation.badge}
        </div>
      )}

      <p className="text-[11px] font-medium tracking-[0.05em] text-[#c96a00]">{presentation?.eyebrow}</p>

      <div className="mt-1 flex items-baseline justify-between">
        <h2 className="text-[20px] font-bold text-[#172033]">{plan.plan} Tier</h2>
        <div className="flex items-baseline">
          <span className="text-[20px] font-bold text-[#111827]">
            {isNumericPrice ? `$${price}` : price}
          </span>
          {isNumericPrice && <span className="ml-0.5 text-[13px] text-[#52627d]">/mo</span>}
        </div>
      </div>

      <p className="mt-1 text-right text-[11px] text-[#8b95a2]">
        {!isNumericPrice
          ? "Quoted per contract"
          : Number(price) === 0
            ? "No charge"
            : "USD, billed monthly"}
      </p>

      <p className="mt-3 min-h-[62px] text-[13px] leading-[1.7] text-[#65738b]">{presentation?.description}</p>

      <ul className="mt-4 flex-1 space-y-2 rounded-[5px] border border-[#dce2ea] bg-[#fafbfc] px-3 py-2.5">
        {[`${plan.monthly_request_limit.toLocaleString()} requests / month`, ...(presentation?.features ?? [])].map(
          (feature) => (
            <li key={feature} className="flex items-start gap-2 text-[12px] leading-[1.35] text-[#30405a]">
              <Check size={11} strokeWidth={2} className="mt-[1px] shrink-0 text-[#55708f]" />
              <span>{feature}</span>
            </li>
          )
        )}
      </ul>

      {plan.plan === "ENTERPRISE" ? (
        <a
          href={`mailto:${siteInfo.contactEmail}?subject=CompSmooth%20Enterprise`}
          className="mt-5 flex h-9 w-full items-center justify-center gap-1.5 rounded-[4px] border border-[#c96a00] text-[13px] font-semibold text-[#c96a00] transition hover:bg-[#fff4e8]"
        >
          <Mail size={12} />
          Contact sales
        </a>
      ) : (
        <Link
          href="/signup"
          className="mt-5 flex h-9 w-full items-center justify-center gap-1.5 rounded-[4px] bg-[#c96a00] text-[13px] font-semibold text-white transition hover:bg-[#b75f00]"
        >
          {isNumericPrice && Number(price) === 0 ? "Start for free" : "Get started"}
          <ArrowRight size={12} />
        </Link>
      )}
    </article>
  );
}
