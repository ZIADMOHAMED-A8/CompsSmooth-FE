"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation } from "@tanstack/react-query";

import { createCheckoutSessionAction } from "../actions/createCheckoutSessionAction";
import type { CreateCheckoutSessionPayload } from "../types/plan.types";

export function useCreateCheckoutSession() {
  return useMutation({
    mutationFn: (payload: CreateCheckoutSessionPayload) =>
      unwrapAction(createCheckoutSessionAction)(payload),
  });
}