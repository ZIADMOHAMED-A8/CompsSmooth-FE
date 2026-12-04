"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { signupAction } from "../actions/signupAction";

export function useSignup() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: signupAction,
    gcTime: 0,
    onSuccess: () => {
      // The action has already signed the user in; send them to the dashboard.
      queryClient.clear();
      router.replace("/");
      router.refresh();
    },
  });
}
