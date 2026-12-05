import Link from "next/link";
import { BrandHeader } from "./components/BrandHeader";
import { PublicLinks } from "@/app/components/public/PublicFooter";
import { SystemStatus } from "./components/SystemStatus";
import { SignupForm } from "./components/SignupForm";
import { SSOButtons } from "./components/SSOButtons";
import { SecurityBadge } from "./components/SecurityBadge";
import { FooterStatus } from "./components/FooterStatus";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fb] px-5 py-7 text-[#172033]">
   

      <div className="mx-auto mt-[90px] flex w-full max-w-[440px] flex-col items-center">

        <section className="mt-5 w-full rounded-[9px] border border-[#dce2ea] bg-white px-6 py-6 shadow-[0_12px_30px_rgba(20,32,50,0.06)]">
          <BrandHeader />

          <SignupForm />

          <p className="mt-4 text-center text-[12px] text-[#687382]">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="font-medium text-[#c96a00] hover:underline">Terms of Service</Link>{" "}
            and{" "}
            <Link href="/privacy" className="font-medium text-[#c96a00] hover:underline">Privacy Notice</Link>.
          </p>
        </section>

        <FooterStatus />

        <PublicLinks className="mt-4 justify-center text-[12px] text-[#687382]" />
      </div>
    </main>
  );
}