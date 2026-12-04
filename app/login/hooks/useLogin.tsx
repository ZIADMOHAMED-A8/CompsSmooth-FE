"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { loginAction } from "../actions/loginAction";
import type { LoginFormValues } from "@/schemas/loginSchema";

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: LoginFormValues) => unwrapAction(loginAction)(payload),
    onSuccess: () => {
      // Drop anything cached for a previous user, then go to the dashboard with the new session.
      queryClient.clear();
      router.replace("/");
      router.refresh();
    },
  });
}
