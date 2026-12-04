import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  CalendarDays,
  CalendarRange,
  Rocket,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import { daysUntilReset, formatDate } from "@/app/helpers/format";
import type { UsageResponse } from "../types/usage.types";

type UsageData = UsageResponse["data"];

export function PlanDetailsCard({ plan, usage }: Pick<UsageData, "plan" | "usage">) {
  const reset = daysUntilReset(usage.periodStart);

  return (
    <section className="rounded-[4px] border border-[#dce2e8] bg-white">
      <div className="border-b border-[#e6e9ed] px-4 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
          Billing Period
        </p>
        <h2 className="mt-1 text-[15px] font-semibold text-[#263241]">
          {plan.name} plan details
        </h2>
      </div>

      <div className="space-y-2 p-4">
        <DetailRow icon={CalendarDays} label="Plan started" value={formatDate(plan.startDate)} />
        <DetailRow icon={CalendarRange} label="Current period began" value={formatDate(usage.periodStart)} />
        <DetailRow
          icon={CalendarClock}
          label="Runs reset"
          value={
            reset
              ? `${formatDate(reset.resetDate.toISOString())} (in ${reset.days} day${reset.days === 1 ? "" : "s"})`
              : "—"
          }
        />
        <DetailRow
          icon={CalendarClock}
          label="Plan expires"
          value={plan.expirationDate ? formatDate(plan.expirationDate) : "No expiration"}
        />
      </div>
    </section>
  );
}

function DetailRow({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-[4px] bg-[#f7f8fa] px-3 py-2.5">
      <span className="flex items-center gap-2 text-[12px] text-[#687382]">
        <Icon size={13} className="text-[#9099a6]" />
        {label}
      </span>
      <span className="text-right text-[12px] font-semibold text-[#263241]">{value}</span>
    </div>
  );
}

export function MonthComparisonCard({ propertiesRan }: Pick<UsageData, "propertiesRan">) {
  const { thisMonth, lastMonth } = propertiesRan;
  const max = Math.max(thisMonth, lastMonth, 1);
  const diff = thisMonth - lastMonth;
  const up = diff >= 0;
  const TrendIcon = up ? TrendingUp : TrendingDown;

  const rows = [
    { label: "This month", value: thisMonth, current: true },
    { label: "Last month", value: lastMonth, current: false },
  ];

  return (
    <section className="rounded-[4px] border border-[#dce2e8] bg-white">
      <div className="flex items-start justify-between border-b border-[#e6e9ed] px-4 py-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
            Activity
          </p>
          <h2 className="mt-1 text-[15px] font-semibold text-[#263241]">
            Properties analyzed
          </h2>
        </div>

        <span
          className={`inline-flex items-center gap-1 rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium ${
            up ? "bg-[#eef8f2] text-[#178848]" : "bg-[#fff1ed] text-[#b54730]"
          }`}
        >
          <TrendIcon size={11} />
          {up ? "+" : ""}
          {diff} vs last month
        </span>
      </div>

      <div className="space-y-4 p-4">
        {rows.map((row) => (
          <div key={row.label} title={`${row.label}: ${row.value} properties`}>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[12px] text-[#687382]">{row.label}</span>
              <span className="text-[13px] font-semibold text-[#18212f]">{row.value}</span>
            </div>
            <div className="h-[10px] overflow-hidden rounded-full bg-[#f1f3f5]">
              <div
                className={`h-full rounded-full ${row.current ? "bg-[#c96a00]" : "bg-[#c6ced8]"}`}
                style={{ width: `${(row.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}

        <p className="border-t border-[#edf0f3] pt-3 text-[11px] leading-[1.5] text-[#9099a6]">
          {thisMonth === 0 && lastMonth === 0
            ? "No properties analyzed yet. Run your first comp from the dashboard."
            : up
              ? "You're analyzing more deals than last month. Keep the pipeline moving."
              : "Fewer properties than last month so far. There's still time this period."}
        </p>
      </div>
    </section>
  );
}

export function UpgradeBanner({ usage, planName }: { usage: UsageData["usage"]; planName: string }) {
  const percent = usage.limit > 0 ? (usage.used / usage.limit) * 100 : 0;
  const atLimit = usage.remaining <= 0;

  if (percent < 70) {
    return (
      <div className="flex flex-col gap-3 rounded-[4px] border border-[#dce2e8] bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold text-[#263241]">Plenty of runs left on {planName}</p>
          <p className="mt-0.5 text-[11px] text-[#9099a6]">
            You have {usage.remaining} comp runs available this period.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[4px] border border-[#dce2e8] px-3.5 text-[12px] font-semibold text-[#4f5b69] transition hover:border-[#c96a00] hover:text-[#c96a00]"
        >
          Run a comp
          <ArrowRight size={12} />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 rounded-[4px] border border-[#f1d3ad] bg-[#fffaf3] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-[13px] font-semibold text-[#7a4a10]">
          {atLimit ? "You've reached your monthly limit" : `You've used ${percent.toFixed(0)}% of your runs`}
        </p>
        <p className="mt-0.5 text-[11px] text-[#9a6a2e]">
          Upgrade your plan to keep running comps without waiting for the next period.
        </p>
      </div>
      <Link
        href="/plans"
        className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[4px] bg-[#c96a00] px-3.5 text-[12px] font-semibold text-white transition hover:bg-[#b75f00]"
      >
        <Rocket size={12} />
        View plans
      </Link>
    </div>
  );
}
