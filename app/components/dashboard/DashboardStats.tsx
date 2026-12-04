"use client";

import {
  Activity,
  BarChart3,
  CreditCard,
  Gauge,
  type LucideIcon,
} from "lucide-react";

import { useUsage } from "@/app/usage/hooks/useUsage";
import { useRecentComps } from "@/app/hooks/useRecentComps";

export function DashboardStats() {
  const { data, isLoading } = useUsage();
  const recent = useRecentComps(1, 10);

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[84px] animate-pulse rounded-[4px] border border-[#dce2e8] bg-white"
          />
        ))}
      </div>
    );
  }

  if (!data) return null;

  const { plan, usage, propertiesRan } = data.data;
  const percent = usage.limit > 0 ? Math.min((usage.used / usage.limit) * 100, 100) : 0;
  const totalAnalyzed = recent.data?.data.pagination?.total;

  return (
    <div className="grid grid-cols-2 gap-2 xl:grid-cols-4">
      <StatTile
        icon={Gauge}
        label="Runs used"
        value={`${usage.used}`}
        suffix={`/ ${usage.limit}`}
        meter={percent}
      />
      <StatTile
        icon={Activity}
        label="Runs remaining"
        value={`${usage.remaining}`}
        suffix="this period"
        tone={usage.remaining === 0 ? "danger" : "default"}
      />
      <StatTile
        icon={BarChart3}
        label="Properties this month"
        value={`${propertiesRan.thisMonth}`}
        suffix={`${propertiesRan.lastMonth} last month`}
      />
      <StatTile
        icon={CreditCard}
        label="Current plan"
        value={plan.name}
        suffix={
          totalAnalyzed !== undefined
            ? `${totalAnalyzed} analyzed all-time`
            : "active"
        }
      />
    </div>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
  suffix,
  meter,
  tone = "default",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  suffix?: string;
  meter?: number;
  tone?: "default" | "danger";
}) {
  return (
    <div className="rounded-[4px] border border-[#dce2e8] bg-white px-3.5 py-3">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-medium text-[#687382]">{label}</p>

        <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[#fff4e8] text-[#c96a00]">
          <Icon size={12} strokeWidth={1.9} />
        </span>
      </div>

      <div className="mt-1.5 flex items-baseline gap-1.5">
        <p
          className={`truncate text-[20px] font-semibold leading-none ${
            tone === "danger" ? "text-[#b54730]" : "text-[#18212f]"
          }`}
        >
          {value}
        </p>

        {suffix && (
          <span className="truncate text-[10px] text-[#8b95a2]">{suffix}</span>
        )}
      </div>

      {typeof meter === "number" && (
        <div
          className="mt-2.5 h-[4px] overflow-hidden rounded-full bg-[#edf0f3]"
          role="meter"
          aria-label={`${label}: ${meter.toFixed(0)}%`}
          aria-valuenow={Math.round(meter)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full ${meter >= 90 ? "bg-[#b54730]" : "bg-[#c96a00]"}`}
            style={{ width: `${meter}%` }}
          />
        </div>
      )}
    </div>
  );
}
