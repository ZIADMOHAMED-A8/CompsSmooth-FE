"use client";

import { unwrapAction } from "@/app/helpers/actionResult";

import { useMutation } from "@tanstack/react-query";
import { runCompsAction } from "../actions/searchAddressAction";
import type { RunCompsRequest } from "../types/runComps.types";

export function useSearchAddress() {
  return useMutation({
    mutationFn: (payload: RunCompsRequest) => unwrapAction(runCompsAction)(payload),
  });
}