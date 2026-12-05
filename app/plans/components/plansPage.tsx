"use client";

import { useMemo } from "react";
import Link from "next/link";
import { CreditCard, ShieldCheck } from "lucide-react";

import { usePlans } from "../hooks/useGetPlans";
import { PlanCard } from "./PlanCard";
import { PlanComparisonTable } from "./PlanComparisonTable";
import { PlanFaq } from "./PlanFaq";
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

            <PlanComparisonTable
              plans={displayPlans.map((plan) => ({
                tier: plan.plan,
                limit: plan.monthly_request_limit,
              }))}
            />
          </>
        )}

        <PlanFaq />

        <p className="flex items-center justify-center gap-1.5 pb-2 text-[11px] text-[#9099a6]">
          <ShieldCheck size={12} />
          Payments are processed securely by Paddle, our Merchant of Record.
        </p>

        <p className="pb-2 text-center text-[11px] text-[#9099a6]">
          By subscribing you agree to our{" "}
          <Link href="/terms" className="underline hover:text-[#c96a00]">Terms of Service</Link>,{" "}
          <Link href="/privacy" className="underline hover:text-[#c96a00]">Privacy Notice</Link> and{" "}
          <Link href="/refund-policy" className="underline hover:text-[#c96a00]">Refund Policy</Link>.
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
