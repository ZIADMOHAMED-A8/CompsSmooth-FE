import { BrandHeader } from "./components/BrandHeader";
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

        
        </section>

        <FooterStatus />
      </div>
    </main>
  );
}