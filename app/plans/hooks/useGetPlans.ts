"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useQuery } from "@tanstack/react-query";
import { useIsAuthenticated } from "@/app/auth/AuthStateProvider";
import { getPlansAction } from "../actions/getPlansAction";

export function usePlans() {
  const isAuthenticated = useIsAuthenticated();

  return useQuery({
    queryKey: ["plans"],
    enabled: isAuthenticated,
    queryFn: () => unwrapAction(getPlansAction)(),
  });
}