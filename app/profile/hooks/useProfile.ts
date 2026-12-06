"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useIsAuthenticated } from "@/app/auth/AuthStateProvider";

import {
  getProfileAction,
  updateProfileAction,
} from "../actions/profileActions";
import type { UpdateProfilePayload } from "../types/profile.types";

const profileQueryKey = ["profile"];

export function useProfile() {
  const isAuthenticated = useIsAuthenticated();

  return useQuery({
    queryKey: profileQueryKey,
    enabled: isAuthenticated,
    queryFn: () => unwrapAction(getProfileAction)(),
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateProfilePayload) => unwrapAction(updateProfileAction)(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(profileQueryKey, data);
      queryClient.invalidateQueries({ queryKey: profileQueryKey });
    },
  });
}
