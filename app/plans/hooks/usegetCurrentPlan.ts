"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useQuery } from "@tanstack/react-query";
import { getCurrentPlan } from "../actions/getCurrentPlan";

export function useGetCurrentPlan() {
  return useQuery({
    queryKey: ["currentPlan"],
    queryFn: () => unwrapAction(getCurrentPlan)(),
     retry: false,
  });
}