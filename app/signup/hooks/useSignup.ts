"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { signupAction } from "../actions/signupAction";
import type { SignupFormValues } from "@/schemas/signupSchema";

export function useSignup() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SignupFormValues) => unwrapAction(signupAction)(payload),
    gcTime: 0,
    onSuccess: () => {
      // The action has already signed the user in; send them to the dashboard.
      queryClient.clear();
      router.replace("/");
      router.refresh();
    },
  });
}
