"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useQuery } from "@tanstack/react-query";
import { useIsAuthenticated } from "@/app/auth/AuthStateProvider";
import { getCurrentPlan } from "../actions/getCurrentPlan";

export function useGetCurrentPlan() {
  const isAuthenticated = useIsAuthenticated();

  return useQuery({
    queryKey: ["currentPlan"],
    enabled: isAuthenticated,
    queryFn: () => unwrapAction(getCurrentPlan)(),
     retry: false,
  });
}