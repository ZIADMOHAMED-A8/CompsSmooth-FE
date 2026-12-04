"use client";

import { useQuery } from "@tanstack/react-query";
import { getOtpSessionAction } from "../otpActions";
import type { OtpPurpose } from "@/app/otpAuth";

export function useOtpSession(purpose: OtpPurpose, enabled = true) {
  return useQuery({
    queryKey: ["otp-flow-session", purpose],
    queryFn: () => getOtpSessionAction(purpose),
    enabled,
    staleTime: 0,
    refetchOnWindowFocus: false,
  });
}
