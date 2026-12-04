"use client";

import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  Clock,
  Lightbulb,
  MapPin,
  Rocket,
  Ruler,
  Target,
} from "lucide-react";

import { useUsage } from "@/app/usage/hooks/useUsage";
import { daysUntilReset, formatDate } from "@/app/helpers/format";

export function DashboardSidebar() {
  return (
    <aside className="space-y-4">
      <UsageSnapshot />
      <MaoFormulaCard />
      <TipsCard />
    </aside>
  );
}

function UsageSnapshot() {
  const { data, isLoading } = useUsage();

  if (isLoading) {
    return (
      <div className="h-[196px] animate-pulse rounded-[4px] border border-[#dce2e8] bg-white" />
    );
  }

  if (!data) return null;

  const { plan, usage } = data.data;
  const percent = usage.limit > 0 ? Math.min((usage.used / usage.limit) * 100, 100) : 0;
  const reset = daysUntilReset(usage.periodStart);
  const nearLimit = percent >= 80;

  return (
    <section className="overflow-hidden rounded-[4px] border border-[#dce2e8] bg-white">
      <div className="flex items-center justify-between border-b border-[#e6e9ed] px-4 py-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
            Your plan
          </p>
          <h3 className="mt-1 text-[15px] font-semibold text-[#18212f]">
            {plan.name}
          </h3>
        </div>

        <Link
          href="/usage"
          className="text-[11px] font-medium text-[#687382] transition-colors hover:text-[#c96a00]"
        >
          Details
        </Link>
      </div>

      <div className="p-4">
        <div className="flex items-baseline justify-between">
          <p className="text-[24px] font-semibold leading-none text-[#18212f]">
            {usage.used}
            <span className="ml-1 text-[12px] font-normal text-[#9099a6]">
              / {usage.limit} runs
            </span>
          </p>
          <span className="text-[11px] font-medium text-[#4f5b69]">
            {percent.toFixed(0)}%
          </span>
        </div>

        <div className="mt-3 h-[6px] overflow-hidden rounded-full bg-[#edf0f3]">
          <div
            className={`h-full rounded-full ${nearLimit ? "bg-[#b54730]" : "bg-[#c96a00]"}`}
            style={{ width: `${percent}%` }}
          />
        </div>

        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[#9099a6]">
          <Clock size={11} />
          {reset
            ? `Resets in ${reset.days} day${reset.days === 1 ? "" : "s"} on ${formatDate(reset.resetDate.toISOString())}`
            : "Monthly period"}
        </div>

        {nearLimit && (
          <Link
            href="/plans"
            className="mt-4 flex h-9 w-full items-center justify-center gap-1.5 rounded-[4px] bg-[#c96a00] text-[12px] font-semibold text-white transition hover:bg-[#b75f00]"
          >
            <Rocket size={12} />
            Upgrade for more runs
          </Link>
        )}

        {!nearLimit && (
          <Link
            href="/plans"
            className="mt-4 flex h-9 w-full items-center justify-center gap-1.5 rounded-[4px] border border-[#dce2e8] text-[12px] font-semibold text-[#4f5b69] transition hover:border-[#c96a00] hover:text-[#c96a00]"
          >
            Compare plans
            <ArrowRight size={12} />
          </Link>
        )}
      </div>
    </section>
  );
}

function MaoFormulaCard() {
  return (
    <section className="rounded-[4px] border border-[#dce2e8] bg-white">
      <div className="flex items-center gap-2 border-b border-[#e6e9ed] px-4 py-3">
        <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#fff4e8] text-[#c96a00]">
          <Calculator size={12} />
        </span>
        <h3 className="text-[13px] font-semibold text-[#263241]">
          How MAO is calculated
        </h3>
      </div>

      <div className="p-4">
        <div className="rounded-[4px] border border-dashed border-[#e3c9a6] bg-[#fffaf3] px-3 py-2.5 text-center font-mono text-[12px] text-[#7a4a10]">
          MAO = (ARV × 70%) − Repairs − Profit
        </div>

        <ul className="mt-3 space-y-2 text-[11px] leading-[1.5] text-[#687382]">
          <li>
            <span className="font-semibold text-[#263241]">ARV:</span> the
            median after-repair value from weighted comparable sales.
          </li>
          <li>
            <span className="font-semibold text-[#263241]">70% rule:</span>
            leaves room for holding, closing and selling costs.
          </li>
          <li>
            <span className="font-semibold text-[#263241]">Repairs &amp; profit:</span>{" "}
            the assumptions you enter in the comp model.
          </li>
        </ul>
      </div>
    </section>
  );
}

const tips = [
  {
    icon: MapPin,
    text: "Use the full street address with city, state and ZIP for the most accurate match.",
  },
  {
    icon: Ruler,
    text: "Comps closer in distance and square footage carry more weight in the ARV.",
  },
  {
    icon: Target,
    text: "Check the confidence label: low confidence means few nearby sales, so verify manually.",
  },
];

function TipsCard() {
  return (
    <section className="rounded-[4px] border border-[#dce2e8] bg-white">
      <div className="flex items-center gap-2 border-b border-[#e6e9ed] px-4 py-3">
        <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#eef6fb] text-[#1683c7]">
          <Lightbulb size={12} />
        </span>
        <h3 className="text-[13px] font-semibold text-[#263241]">
          Tips for better comps
        </h3>
      </div>

      <ul className="divide-y divide-[#edf0f3]">
        {tips.map(({ icon: Icon, text }) => (
          <li key={text} className="flex gap-2.5 px-4 py-3">
            <Icon size={13} className="mt-[1px] shrink-0 text-[#9099a6]" />
            <p className="text-[11px] leading-[1.5] text-[#687382]">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
