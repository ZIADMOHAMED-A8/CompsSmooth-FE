import { ShieldCheck } from "lucide-react";
import Image from "next/image";

export function BrandHeader() {
  return (
    <div className="text-center">
      {/* Logo */}
       <Image alt="compsmooth logo" src="/Logo.png"
       width={600}
       height={600}
       ></Image>



      <h2 className="mt-1.5 text-[21px] font-semibold text-[#172033]">
        Welcome back
      </h2>

      <p className="mt-1 text-[15px] text-[#65738b]">
        Sign in to access your property search & comp workspace
      </p>
    </div>
  );
}