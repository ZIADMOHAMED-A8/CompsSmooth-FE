"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useQuery } from "@tanstack/react-query";
import { useIsAuthenticated } from "@/app/auth/AuthStateProvider";

import { getRecentCompsAction } from "../actions/getRecentCompsAction";

export function useRecentComps(
  page = 1,
  limit = 20
) {
  const isAuthenticated = useIsAuthenticated();

  return useQuery({
    queryKey: ["recent-comps", page, limit],
    enabled: isAuthenticated,

    queryFn: () =>
      unwrapAction(getRecentCompsAction)({
        page,
        limit,
      }),

    placeholderData: (previousData) => previousData,
  });
}