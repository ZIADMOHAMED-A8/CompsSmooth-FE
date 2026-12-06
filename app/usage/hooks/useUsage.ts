"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useQuery } from "@tanstack/react-query";
import { useIsAuthenticated } from "@/app/auth/AuthStateProvider";

import { getUsageAction } from "../actions/getUsageAction";

export function useUsage() {
  const isAuthenticated = useIsAuthenticated();

  return useQuery({
    queryKey: ["usage"],
    enabled: isAuthenticated,
    queryFn: () => unwrapAction(getUsageAction)(),
  });
}