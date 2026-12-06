"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginAction } from "../actions/loginAction";
import type { LoginFormValues } from "@/schemas/loginSchema";

export function useLogin(redirectTo = "/") {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginFormValues) => unwrapAction(loginAction)(payload),
    onSuccess: () => {
      // Drop anything cached for a previous user, then return to where the visitor
      // came from (already sanitised to a same-site path) with the new session.
      queryClient.clear();
      router.replace(redirectTo);
      router.refresh();
    },
  });
}
