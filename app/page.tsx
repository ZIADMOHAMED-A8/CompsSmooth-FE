import type { Metadata } from "next";

import { auth } from "./auth";
import { RecentComps } from "./components/recent-comps/RecentComps";
import { RunCompsForm, type RunCompsInitialValues } from "./components/RunCompsForm";
import { DashboardHeader } from "./components/dashboard/DashboardHeader";
import { DashboardStats } from "./components/dashboard/DashboardStats";
import { DashboardSidebar } from "./components/dashboard/DashboardSidebar";
import { LandingPage } from "./components/landing/LandingPage";

export const metadata: Metadata = {
  title: "CompSmooth | Comps, ARV & Max Allowable Offer for Real Estate Investors",
  description:
    "CompSmooth pulls comparable sales, estimates after-repair value (ARV) and calculates your maximum allowable offer (MAO) in seconds. Built for real estate investors and wholesalers.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "CompSmooth",
    url: "/",
    title: "CompSmooth | Comps, ARV & Max Allowable Offer for Real Estate Investors",
    description:
      "Comparable sales, ARV and maximum allowable offer (MAO) in seconds for real estate investors and wholesalers.",
  },
};

/** Property fields carried in the URL, e.g. when returning from /login?redirect=/?address=... */
function readPropertyParams(params: Record<string, string | string[] | undefined>): RunCompsInitialValues {
  const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);
  const money = (value: string | string[] | undefined) => {
    const parsed = Number(first(value));
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
  };

  return {
    address: first(params.address)?.slice(0, 200),
    repairs: money(params.repairs),
    desired_profit: money(params.desired_profit),
  };
}

export default async function HomePage({ searchParams }: PageProps<"/">) {
  const [session, params] = await Promise.all([auth(), searchParams]);
  const initialValues = readPropertyParams(params);

  // Public landing page for logged-out visitors (and Paddle's reviewers).
  if (!session?.accessToken) {
    return <LandingPage initialValues={initialValues} />;
  }

  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-4 px-5 py-5">
      <DashboardHeader />

      <DashboardStats />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-4">
          <RunCompsForm initialValues={initialValues} />
          <RecentComps limit={5} />
        </div>

        <DashboardSidebar />
      </div>
    </div>
  );
}
