import { Building2 } from "lucide-react";

export function RecentCompsEmpty() {
  return (
    <div className="flex flex-col items-center px-4 py-10 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff4e8] text-[#c96a00]">
        <Building2 size={18} />
      </span>

      <p className="mt-3 text-[13px] font-medium text-[#263241]">
        No recent comps
      </p>

      <p className="mt-1 max-w-[280px] text-[11px] leading-[1.5] text-[#9099a6]">
        Properties you analyze will appear here with their beds, baths and
        max allowable offer.
      </p>
    </div>
  );
}
