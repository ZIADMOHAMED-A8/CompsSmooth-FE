"use client";

import Link from "next/link";
import {
  ChartNoAxesCombined,
  ChevronRight,
  CreditCard,
  House,
  KeyRound,
  LogOut,
  MailCheck,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { signOutUser } from "@/app/auth/signOutUser";

import { useUsage } from "@/app/usage/hooks/useUsage";
import { formatDate } from "@/app/helpers/format";

export function ProfilePlanCard() {
  const { data, isLoading } = useUsage();

  if (isLoading) {
    return <div className="h-[150px] animate-pulse rounded-[4px] border border-[#dce2e8] bg-white" />;
  }

  if (!data) return null;

  const { plan, usage } = data.data;
  const percent = usage.limit > 0 ? Math.min((usage.used / usage.limit) * 100, 100) : 0;

  return (
    <section className="rounded-[4px] border border-[#dce2e8] bg-white p-4">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
          Subscription
        </p>
        <span className="rounded-full bg-[#fff4e8] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#b85f00]">
          {plan.name}
        </span>
      </div>

      <div className="mt-3 flex items-baseline justify-between">
        <p className="text-[20px] font-semibold leading-none text-[#18212f]">
          {usage.used}
          <span className="ml-1 text-[12px] font-normal text-[#9099a6]">/ {usage.limit} runs</span>
        </p>
        <span className="text-[11px] text-[#687382]">{usage.remaining} left</span>
      </div>

      <div className="mt-2.5 h-[5px] overflow-hidden rounded-full bg-[#edf0f3]">
        <div
          className={`h-full rounded-full ${percent >= 90 ? "bg-[#b54730]" : "bg-[#c96a00]"}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="mt-2.5 text-[11px] text-[#9099a6]">
        Member of {plan.name} since {formatDate(plan.startDate)}
      </p>

      <Link
        href="/plans"
        className="mt-3 flex h-9 items-center justify-center rounded-[4px] border border-[#dce2e8] text-[12px] font-semibold text-[#4f5b69] transition hover:border-[#c96a00] hover:text-[#c96a00]"
      >
        Manage plan
      </Link>
    </section>
  );
}

const links: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Run a comp", href: "/", icon: House },
  { label: "View usage", href: "/usage", icon: ChartNoAxesCombined },
  { label: "Billing & plans", href: "/plans", icon: CreditCard },
];

export function ProfileQuickLinks() {
  return (
    <section className="overflow-hidden rounded-[4px] border border-[#dce2e8] bg-white">
      <p className="border-b border-[#e6e9ed] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#9099a6]">
        Quick links
      </p>

      <nav className="divide-y divide-[#edf0f3]">
        {links.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 px-4 py-2.5 text-[13px] text-[#263241] transition-colors hover:bg-[#fafbfc] hover:text-[#c96a00]"
          >
            <Icon size={14} className="text-[#9099a6]" />
            <span className="flex-1">{label}</span>
            <ChevronRight size={13} className="text-[#c6ced8]" />
          </Link>
        ))}

        <button
          type="button"
          onClick={() => void signOutUser()}
          className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-[13px] text-[#b54730] transition-colors hover:bg-[#fff1ed]"
        >
          <LogOut size={14} />
          <span className="flex-1">Log out</span>
        </button>
      </nav>
    </section>
  );
}

export function ProfileSecurityCard({
  email,
  onChangePassword,
}: {
  email: string;
  onChangePassword: () => void;
}) {
  return (
    <section className="rounded-[4px] border border-[#dce2e8] bg-white">
      <div className="border-b border-[#e6e9ed] px-4 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d97706]">
          Security
        </p>
        <h2 className="mt-1 text-[15px] font-semibold text-[#263241]">
          Sign-in &amp; protection
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-3">
        <SecurityItem
          icon={MailCheck}
          title="Sign-in email"
          text={email}
        />
        <SecurityItem
          icon={ShieldCheck}
          title="Email verification"
          text="One-time codes are sent to your email for sensitive actions."
        />
        <div className="rounded-[4px] bg-[#f7f8fa] p-3">
          <div className="flex items-center gap-2">
            <KeyRound size={14} className="text-[#697b98]" />
            <p className="text-[12px] font-semibold text-[#263241]">Password</p>
          </div>
          <p className="mt-1 text-[11px] leading-[1.5] text-[#8a94a1]">
            Use a unique password you don&apos;t use anywhere else.
          </p>
          <button
            type="button"
            onClick={onChangePassword}
            className="mt-2 text-[12px] font-semibold text-[#c96a00] hover:text-[#b75f00]"
          >
            Change password
          </button>
        </div>
      </div>
    </section>
  );
}

function SecurityItem({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="min-w-0 rounded-[4px] bg-[#f7f8fa] p-3">
      <div className="flex items-center gap-2">
        <Icon size={14} className="text-[#697b98]" />
        <p className="text-[12px] font-semibold text-[#263241]">{title}</p>
      </div>
      <p className="mt-1 break-words text-[11px] leading-[1.5] text-[#8a94a1]">{text}</p>
    </div>
  );
}
