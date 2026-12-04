"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useQuery } from "@tanstack/react-query";
import { getOtpSessionAction } from "../otpActions";
import type { OtpPurpose } from "@/app/otpAuth";

export function useOtpSession(purpose: OtpPurpose, enabled = true) {
  return useQuery({
    queryKey: ["otp-flow-session", purpose],
    queryFn: () => unwrapAction(getOtpSessionAction)(purpose),
    enabled,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
}
