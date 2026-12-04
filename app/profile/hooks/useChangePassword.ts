"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation } from "@tanstack/react-query";
import { changePasswordAction } from "../actions/changePasswordAction";
import type { ChangePasswordPayload } from "../types/profile.types";

export function useChangePassword() {
  return useMutation({
    mutationFn: (payload: ChangePasswordPayload) => unwrapAction(changePasswordAction)(payload),
    gcTime: 0,
  });
}
