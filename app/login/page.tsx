
import { FooterStatus } from "./components/FooterStatus";
import { secureHeapUsed } from "crypto";
import { SecurityBadge } from "./SecurityBadge";
import { SSOButtons } from "./components/SSOButtons";
import { LoginForm } from "./components/LoginForm";
import { SystemStatus } from "./components/systemStatus";
import { BrandHeader } from "./components/BrandHeader";
import { PublicLinks } from "@/app/components/public/PublicFooter";


export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f8f9fb] px-5 py-7 text-[#172033]">
      {/* Top architecture label */}
      <div className="flex justify-center">
      
      </div>

      <div className="mx-auto mt-[125px] flex w-full max-w-[440px] flex-col items-center">

        <section className="mt-5 w-full rounded-[9px] border border-[#dce2ea] bg-white px-6 py-6 shadow-[0_12px_30px_rgba(20,32,50,0.06)]">
          <BrandHeader />

          <LoginForm />


        </section>

        <PublicLinks className="mt-6 justify-center text-[12px] text-[#687382]" />

      </div>
    </main>
  );
}