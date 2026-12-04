"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { getAccountOtpSessionAction, requestAccountPasswordOtpAction } from "../otpActions";

export function useRequestAccountPasswordOtp() {
  return useMutation({
    mutationFn: requestAccountPasswordOtpAction,
  });
}

export function useAccountOtpSession(enabled: boolean) {
  return useQuery({
    queryKey: ["otp-flow-session", "account", "PASSWORD_RESET"],
    queryFn: getAccountOtpSessionAction,
    enabled,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
}
