import { ShieldCheck } from "lucide-react";
import Image from "next/image";

export function BrandHeader({
  title = "Create your account",
  description = "Set up your property search & comp workspace",
}: { title?: string; description?: string }) {
  return (
    <div className="text-center">
      <Image alt="compsmooth logo" src="/Logo.png"
       width={600}
       height={600}
       ></Image>

  

      <h2 className="mt-1.5 text-[21px] font-semibold text-[#172033]">
        {title}
      </h2>

      <p className="mt-1 text-[15px] text-[#65738b]">
        {description}
      </p>
    </div>
  );
}
