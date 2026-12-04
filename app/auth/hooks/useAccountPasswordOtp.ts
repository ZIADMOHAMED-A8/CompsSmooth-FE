"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation, useQuery } from "@tanstack/react-query";
import { getAccountOtpSessionAction, requestAccountPasswordOtpAction } from "../otpActions";

export function useRequestAccountPasswordOtp() {
  return useMutation({
    mutationFn: () => unwrapAction(requestAccountPasswordOtpAction)(),
  });
}

export function useAccountOtpSession(enabled: boolean) {
  return useQuery({
    queryKey: ["otp-flow-session", "account", "PASSWORD_RESET"],
    queryFn: () => unwrapAction(getAccountOtpSessionAction)(),
    enabled,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
}
