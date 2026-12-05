import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Payment successful | CompSmooth",
};

export default function CheckoutSuccessPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="w-full max-w-md rounded-[8px] border border-[#d9e0ea] bg-white p-8 text-center">
        <CheckCircle2 size={44} className="mx-auto text-[#c96a00]" strokeWidth={1.8} />
        <h1 className="mt-4 text-[22px] font-semibold text-[#172033]">Payment successful</h1>
        <p className="mt-2 text-[15px] text-[#52627d]">
          Thanks for upgrading! Your new plan will be active within a minute. A receipt from Paddle is on its way to
          your email.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Link
            href="/"
            className="flex h-10 items-center justify-center rounded-[6px] bg-[#c96a00] text-[15px] font-semibold text-white transition hover:bg-[#b75f00]"
          >
            Go to dashboard
          </Link>
          <Link href="/plans" className="text-[14px] font-medium text-[#c96a00] hover:underline">
            View my plan
          </Link>
        </div>
      </div>
    </main>
  );
}
