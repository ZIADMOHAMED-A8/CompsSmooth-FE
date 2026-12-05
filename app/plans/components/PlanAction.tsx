"use client";

import {
  ExternalLink,
  Rocket,
} from "lucide-react";

import { useCreateCheckoutSession } from "../hooks/useCreateCheckoutSession";
import { Plan } from "../types/plan.types";
import { useGetCurrentPlan } from "../hooks/usegetCurrentPlan";
import { siteInfo } from "@/app/legal/siteInfo";

interface PlanActionProps {
  plan: Plan;
}

export function PlanAction({
  plan,
}: PlanActionProps) {
  const checkout = useCreateCheckoutSession();
  const {data:currentPlan,isLoading,isError} = useGetCurrentPlan()
  console.log(currentPlan)

  function handleUpgrade() {
    checkout.mutate(
      {
        planId: plan.id,
      },
      {
        onSuccess: (data) => {
          // Paddle's checkout URL: /checkout?_ptxn=<transaction id>
          window.location.href = data.data.url;
        },
      }
    );
  }

  if (plan.plan === "FREE") {
    return
  }

  if(isLoading){
    return
  }
if (plan.plan === "ENTERPRISE") {
  return (
    <a
      href={`mailto:${siteInfo.contactEmail}?subject=CompSmooth%20Enterprise`}
      className="
        mt-5 flex h-9 w-full
        items-center justify-center gap-1.5
        rounded-[4px]
        bg-[#c96a00]
        text-[13px] font-semibold
        text-white
        transition
        hover:bg-[#b75f00]
      "
        target="_blank"
  rel="noopener noreferrer"
    >
      <Rocket size={11} />
      Email Us
    </a>
  );
}
  const isCurrentPlan=plan.id === currentPlan?.data?.plan?.id

  return (
    <button
      type="button"
      onClick={handleUpgrade}
      disabled={checkout.isPending || isCurrentPlan}
      className="
        mt-5 flex h-9 w-full
        items-center justify-center gap-1.5
        rounded-[4px]
        bg-[#c96a00]
        text-[13px] font-semibold
        text-white
        transition
        hover:bg-[#b75f00]
        disabled:cursor-not-allowed
        disabled:opacity-60
      "
    >
      <Rocket size={11} />
      { isCurrentPlan?
        "This is your current plan." :
        checkout.isPending
          ? "Creating Checkout..."
          : "Upgrade with instant checkout"
      }
      { }
    </button>
  );
}