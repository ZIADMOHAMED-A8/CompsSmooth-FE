import { RecentComps } from "./components/recent-comps/RecentComps";
import { RunCompsForm } from "./components/RunCompsForm";
import { DashboardHeader } from "./components/dashboard/DashboardHeader";
import { DashboardStats } from "./components/dashboard/DashboardStats";
import { DashboardSidebar } from "./components/dashboard/DashboardSidebar";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-[1400px] space-y-4 px-5 py-5">
      <DashboardHeader />

      <DashboardStats />

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_320px]">
        <div className="min-w-0 space-y-4">
          <RunCompsForm />
          <RecentComps limit={5} />
        </div>

        <DashboardSidebar />
      </div>
    </div>
  );
}
