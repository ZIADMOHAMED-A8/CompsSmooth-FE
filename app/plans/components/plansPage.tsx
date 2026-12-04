"use client";

import { useMemo } from "react";
import { Check, ChevronDown, CreditCard, Minus, ShieldCheck } from "lucide-react";

import { usePlans } from "../hooks/useGetPlans";
import { PlanCard } from "./PlanCard";
import { planComparison, planFaqs } from "../data/plans";
import { useUsage } from "@/app/usage/hooks/useUsage";
import { formatDate } from "@/app/helpers/format";

const enterprisePlan = {
  id: "enterprise",
  plan: "ENTERPRISE",
  price: "Custom",
  monthly_request_limit: 50000,
  isFrontendOnly: true as const,
};

export function PlansPage() {
  const {
    data: plans,
    isLoading,
    isError,
    error,
  } = usePlans();

  const displayPlans = useMemo(() => {
    if (!plans) return [];

    return [
      ...plans,
      enterprisePlan,
    ];
  }, [plans]);

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-[#172033]">
      <div className="mx-auto w-full max-w-[1150px] space-y-5 px-5 py-5">
        <PlansHeader />

        <CurrentPlanBanner />

        {isLoading && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[345px] animate-pulse rounded-[7px] border border-[#dce2ea] bg-white"
              />
            ))}
          </div>
        )}

        {isError && (
          <div className="rounded-[6px] border border-red-200 bg-red-50 p-4 text-center">
            <p className="text-[15px] text-red-600">{error.message}</p>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
              {displayPlans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} />
              ))}
            </div>

            <ComparisonTable
              plans={displayPlans.map((plan) => ({
                tier: plan.plan,
                limit: plan.monthly_request_limit,
              }))}
            />
          </>
        )}

        <FaqSection />

        <p className="flex items-center justify-center gap-1.5 pb-2 text-[11px] text-[#9099a6]">
          <ShieldCheck size={12} />
          Payments are processed securely through our checkout provider.
        </p>
      </div>
    </main>
  );
}

function PlansHeader() {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
        Billing
      </p>

      <h1 className="mt-1 text-[22px] font-semibold text-[#18212f]">
        CompSmooth Plans
      </h1>

      <p className="mt-1 text-[12px] text-[#9099a6]">
        Pick the volume and data depth that fits your deal flow. Upgrade any time.
      </p>
    </div>
  );
}

function CurrentPlanBanner() {
  const { data } = useUsage();

  if (!data) return null;

  const { plan, usage } = data.data;
  const percent = usage.limit > 0 ? Math.min((usage.used / usage.limit) * 100, 100) : 0;

  return (
    <section className="flex flex-col gap-4 rounded-[6px] border border-[#dce2ea] bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#fff4e8] text-[#c96a00]">
          <CreditCard size={17} />
        </span>

        <div>
          <p className="text-[11px] font-medium text-[#9099a6]">You&apos;re on</p>
          <p className="text-[15px] font-semibold text-[#18212f]">
            {plan.name} plan
            <span className="ml-2 text-[11px] font-normal text-[#9099a6]">
              {plan.expirationDate
                ? `renews / expires ${formatDate(plan.expirationDate)}`
                : `since ${formatDate(plan.startDate)}`}
            </span>
          </p>
        </div>
      </div>

      <div className="w-full sm:w-[260px]">
        <div className="flex justify-between text-[11px]">
          <span className="text-[#687382]">Runs this period</span>
          <span className="font-semibold text-[#263241]">
            {usage.used} / {usage.limit}
          </span>
        </div>
        <div className="mt-1.5 h-[6px] overflow-hidden rounded-full bg-[#edf0f3]">
          <div
            className={`h-full rounded-full ${percent >= 90 ? "bg-[#b54730]" : "bg-[#c96a00]"}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </section>
  );
}

function ComparisonTable({
  plans,
}: {
  plans: { tier: string; limit: number }[];
}) {
  if (plans.length === 0) return null;

  return (
    <section className="overflow-hidden rounded-[7px] border border-[#dce2ea] bg-white">
      <div className="border-b border-[#e6e9ed] px-4 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
          Compare
        </p>
        <h2 className="mt-1 text-[15px] font-semibold text-[#263241]">
          Everything in each plan
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left">
          <thead>
            <tr className="bg-[#fafbfc]">
              <th className="px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#9099a6]">
                Feature
              </th>
              {plans.map((plan) => (
                <th
                  key={plan.tier}
                  className="px-4 py-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.06em] text-[#263241]"
                >
                  {plan.tier}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#edf0f3]">
            <tr>
              <td className="px-4 py-3 text-[12px] text-[#4f5b69]">Monthly requests</td>
              {plans.map((plan) => (
                <td key={plan.tier} className="px-4 py-3 text-center text-[12px] font-semibold text-[#18212f]">
                  {plan.limit.toLocaleString()}
                </td>
              ))}
            </tr>

            {planComparison.map((row) => (
              <tr key={row.label}>
                <td className="px-4 py-3 text-[12px] text-[#4f5b69]">{row.label}</td>
                {plans.map((plan) => {
                  const value = row.values[plan.tier];

                  return (
                    <td key={plan.tier} className="px-4 py-3 text-center text-[12px] text-[#263241]">
                      {value === true ? (
                        <Check size={14} className="mx-auto text-[#178848]" aria-label="Included" />
                      ) : value === false || value === undefined ? (
                        <Minus size={14} className="mx-auto text-[#c6ced8]" aria-label="Not included" />
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function FaqSection() {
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
