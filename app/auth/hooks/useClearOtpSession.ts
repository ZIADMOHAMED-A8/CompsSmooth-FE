"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation } from "@tanstack/react-query";
import { clearOtpSessionAction } from "../otpActions";

export function useClearOtpSession() {
  return useMutation({
    mutationFn: () => unwrapAction(clearOtpSessionAction)(),
    gcTime: 0,
  });
}
