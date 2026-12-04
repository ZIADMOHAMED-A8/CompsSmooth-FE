"use client";

import { CalendarDays } from "lucide-react";

import { useProfile } from "@/app/profile/hooks/useProfile";

function greeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function DashboardHeader() {
  const { data } = useProfile();
  const firstName = data?.data.user.name?.split(" ")[0];

  const today = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
          Dashboard
        </p>

        <h1 className="mt-1 text-[22px] font-semibold tracking-tight text-[#18212f]">
          {greeting()}
          {firstName ? `, ${firstName}` : ""}
        </h1>

        <p className="mt-1 text-[12px] text-[#9099a6]">
          Run a comp model, review recent deals and keep an eye on your monthly runs.
        </p>
      </div>

      <span className="inline-flex w-fit items-center gap-1.5 rounded-[4px] border border-[#dce2e8] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#687382]">
        <CalendarDays size={12} className="text-[#c96a00]" />
        {today}
      </span>
    </div>
  );
}
