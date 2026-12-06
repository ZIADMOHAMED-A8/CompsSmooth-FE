import Link from "next/link";

import { publicPages, siteInfo } from "@/app/legal/siteInfo";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#e4e8ed] bg-white">
      <div className="mx-auto w-full max-w-[1150px] px-5 py-6 text-[12px] text-[#687382]">
        <p className="max-w-[760px] text-[11px] italic leading-[1.6] text-[#8b95a2]">
          {siteInfo.productName} provides automated real estate data estimates for informational purposes only and
          does not constitute a licensed appraisal, legal, or financial advice.
        </p>

        <div className="mt-4 flex flex-col gap-3 border-t border-[#edf0f3] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteInfo.operatorDescription}. All rights reserved.
          </p>

          <PublicLinks />
        </div>
      </div>
    </footer>
  );
}

/** The pricing and legal links, for pages that already have their own footer area. */
export function PublicLinks({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="Legal" className={`flex flex-wrap items-center gap-x-4 gap-y-1 ${className}`}>
      {publicPages.map((page) => (
        <Link key={page.href} href={page.href} className="hover:text-[#c96a00] hover:underline">
          {page.label}
        </Link>
      ))}
      <a href={`mailto:${siteInfo.contactEmail}`} className="hover:text-[#c96a00] hover:underline">
        Contact: {siteInfo.contactEmail}
      </a>
    </nav>
  );
}
